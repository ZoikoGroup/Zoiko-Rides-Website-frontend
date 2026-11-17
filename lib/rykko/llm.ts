/**
 * Model providers for Rykko's optional AI layer. Server only.
 *
 * Both providers get the same instructions and sources and must return the same JSON shape;
 * the route then verifies every quote before anything is shown, whichever model wrote it.
 *
 * Settings (.env):
 *   RYKKO_AI_ENABLED=true
 *   RYKKO_AI_PROVIDER=groq | anthropic      (defaults to whichever key is set, Groq first)
 *   GROQ_API_KEY=...        RYKKO_AI_MODEL=openai/gpt-oss-120b
 *   ANTHROPIC_API_KEY=...   RYKKO_AI_MODEL=claude-opus-5-5
 */
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

export const AnswerSchema = z.object({
  answer: z.string(),
  evidence: z.array(z.object({ source_id: z.string(), quote: z.string() })),
  follow_up_ids: z.array(z.string()),
  grounded: z.boolean(),
  needs_human: z.boolean(),
});
export type ModelAnswer = z.infer<typeof AnswerSchema>;

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type Provider = "groq" | "anthropic";

export function aiProvider(): Provider | null {
  if (process.env.RYKKO_AI_ENABLED !== "true") return null;
  const wanted = process.env.RYKKO_AI_PROVIDER?.toLowerCase();
  if (wanted === "groq") return process.env.GROQ_API_KEY ? "groq" : null;
  if (wanted === "anthropic") return process.env.ANTHROPIC_API_KEY ? "anthropic" : null;
  if (process.env.GROQ_API_KEY) return "groq";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

const DEFAULT_MODEL: Record<Provider, string> = {
  groq: "openai/gpt-oss-120b",
  anthropic: "claude-opus-5-5",
};

export function aiModel(provider: Provider): string {
  return process.env.RYKKO_AI_MODEL || DEFAULT_MODEL[provider];
}

const TIMEOUT_MS = 20_000;

/** Thrown for provider failures; the route logs it and falls back to sourced answers. */
export class LlmError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

// ---------------------------------------------------------------- Groq (OpenAI-compatible API)

// Strict JSON schema: Groq constrains the output to exactly this shape.
const GROQ_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["answer", "evidence", "follow_up_ids", "grounded", "needs_human"],
  properties: {
    answer: { type: "string" },
    evidence: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["source_id", "quote"],
        properties: { source_id: { type: "string" }, quote: { type: "string" } },
      },
    },
    follow_up_ids: { type: "array", items: { type: "string" } },
    grounded: { type: "boolean" },
    needs_human: { type: "boolean" },
  },
} as const;

let groqPausedUntil = 0;

async function groqAnswer(system: string, turns: ChatTurn[]): Promise<ModelAnswer | null> {
  const body = {
    model: aiModel("groq"),
    temperature: 0,
    max_completion_tokens: 2500,
    // gpt-oss models reason before answering; "low" keeps replies fast for chat.
    ...(aiModel("groq").startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {}),
    messages: [{ role: "system", content: system }, ...turns],
    response_format: { type: "json_schema", json_schema: { name: "rykko_answer", strict: true, schema: GROQ_SCHEMA } },
  };

  // While Groq has asked us to wait, don't spend quota: the visitor gets the sourced answer.
  if (Date.now() < groqPausedUntil) return null;

  // One retry on server errors only; rate limits pause the AI layer until Groq's retry-after.
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        choices?: { finish_reason?: string; message?: { content?: string | null } }[];
      };
      const choice = data.choices?.[0];
      if (!choice?.message?.content || choice.finish_reason !== "stop") return null;
      try {
        const parsed = AnswerSchema.safeParse(JSON.parse(choice.message.content));
        return parsed.success ? parsed.data : null;
      } catch {
        return null;
      }
    }
    if (res.status === 429) {
      const wait = Number(res.headers.get("retry-after")) || 10;
      groqPausedUntil = Date.now() + Math.min(wait, 120) * 1000;
      throw new LlmError(`Groq rate limit reached; AI paused for ${Math.ceil(wait)}s`, 429);
    }
    if (attempt === 0 && res.status >= 500) {
      await new Promise((r) => setTimeout(r, 600));
      continue;
    }
    throw new LlmError(`Groq API error ${res.status}`, res.status);
  }
  return null;
}

// ---------------------------------------------------------------- Anthropic (Claude)

let anthropic: Anthropic | null = null;

async function anthropicAnswer(system: string, turns: ChatTurn[]): Promise<ModelAnswer | null> {
  anthropic ??= new Anthropic({ timeout: TIMEOUT_MS, maxRetries: 1 });
  try {
    const response = await anthropic.beta.messages.parse({
      model: aiModel("anthropic"),
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: betaZodOutputFormat(AnswerSchema) },
      system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
      messages: turns,
    });
    if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") return null;
    return response.parsed_output ?? null;
  } catch (error) {
    if (error instanceof Anthropic.APIError) throw new LlmError(`Claude API error ${error.status}`, error.status);
    throw error;
  }
}

/** Asks the configured provider; null means "no usable answer" (the route falls back). */
export async function generateAnswer(provider: Provider, system: string, turns: ChatTurn[]): Promise<ModelAnswer | null> {
  return provider === "groq" ? groqAnswer(system, turns) : anthropicAnswer(system, turns);
}
