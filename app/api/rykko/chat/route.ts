/**
 * Rykko answer endpoint. One pipeline for every free-text question:
 *
 *   1. Safety gate (deterministic)           → { mode: "safety" }
 *   2. AI layer, if enabled (Groq or Claude, see lib/rykko/llm.ts), answers from the approved
 *      answers + retrieved passages and must quote its evidence; the verifier rejects any
 *      unquoted fact or number                → { mode: "ai" }
 *   3. Approved answer library (rule engine) → { mode: "rules" } (rendered in the browser)
 *   4. Website / Doc 02 search, quoted verbatim with its page link → { mode: "source" }
 *   5. Nothing reliable found                → { mode: "rules" } (honest "not sure" + help links)
 *
 * Every failure falls through to the next step, so the visitor always gets an answer that came
 * from a source.
 */
import { z } from "zod";
import { KNOWN_IDS, RYKKO_COMPACT_PROMPT, RYKKO_SYSTEM_PROMPT, passagesBlock } from "@/lib/rykko/ai-prompt";
import { analyseParts, multiPartAnswers } from "@/lib/rykko/conversation";
import { MAX_MESSAGE_LENGTH } from "@/lib/rykko/copy";
import { asksAboutPets, resolve } from "@/lib/rykko/intents";
import { KNOWLEDGE } from "@/lib/rykko/knowledge";
import { LlmError, aiModel, aiProvider, generateAnswer, type ChatTurn, type Provider } from "@/lib/rykko/llm";
import { pickSourcedPassage, specificTerms, type Passage } from "@/lib/rykko/retrieval";
import { isSafetyRisk, redactSensitive } from "@/lib/rykko/safety";
import { liveStatus } from "@/lib/rykko/live";
import { SOURCE_REGISTRY, getSearcher } from "@/lib/rykko/sources";
import type { AiReply, RykkoLink } from "@/lib/rykko/types";
import { fixBrand, verifyAnswer } from "@/lib/rykko/verify";

export const dynamic = "force-dynamic";

const MAX_HISTORY = 6;
const RETRIEVE = 8;
const RETRIEVE_COMPACT = 6;
const RATE_LIMIT = { windowMs: 60_000, max: 20 };

// Simple per-IP limiter. Per process only; use a shared store (e.g. Redis) if this runs on several servers.
const hits = new Map<string, { count: number; reset: number }>();
/**
 * Who is asking, for the limiter: the visitor's IP from the proxy headers (nginx sets x-real-ip or
 * x-forwarded-for). If the proxy passes neither, every visitor looks the same, so they share one
 * bucket with a much higher limit instead of all being cut off after 20 messages.
 */
const SHARED = "shared";
const SHARED_MAX = RATE_LIMIT.max * 25;
function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || SHARED;
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + RATE_LIMIT.windowMs });
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    return false;
  }
  entry.count += 1;
  return entry.count > (key === SHARED ? SHARED_MAX : RATE_LIMIT.max);
}

const RequestSchema = z.object({
  text: z.string().min(1).max(MAX_MESSAGE_LENGTH),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(800) }))
    .max(20)
    .default([]),
});

const RULES: AiReply = { mode: "rules" };

function linkFor(p: Passage): RykkoLink {
  if (p.kind === "kb") return KNOWLEDGE.find((e) => e.id === p.id)?.links[0] ?? { label: "Help Center", href: "/help-center" };
  if (p.kind === "page") return { label: p.title || "Open page", href: p.href };
  return { label: "Help Center", href: "/help-center" };
}

/** Step 2: grounded, verified AI answer, or null to fall through. */
async function aiAnswer(provider: Provider, question: string, history: ChatTurn[]): Promise<AiReply | null> {
  const { searcher } = getSearcher();
  // Claude: the whole approved library is in the (cached) system prompt, so retrieve the rest.
  // Groq: token-limited, so send only the most relevant sources of every kind.
  const compact = provider === "groq";
  const retrieved = searcher
    .search(question, RETRIEVE * 2)
    .map((h) => h.passage)
    .filter((p) => compact || p.kind !== "kb")
    .slice(0, compact ? RETRIEVE_COMPACT : RETRIEVE);
  const allowed = new Map<string, Passage>(retrieved.map((p) => [p.id, p]));
  // The model may only cite what it was actually given (title + text, e.g. question + answer).
  const sourceText = (id: string): string | undefined => {
    const p = allowed.get(id);
    if (p) return `${p.title}. ${p.text}`;
    if (compact || !KNOWN_IDS.has(id)) return undefined;
    const e = KNOWLEDGE.find((k) => k.id === id);
    return e ? `${e.question} ${e.answer} ${(e.details ?? []).join(" ")}` : undefined;
  };

  const out = await generateAnswer(provider, compact ? RYKKO_COMPACT_PROMPT : RYKKO_SYSTEM_PROMPT, [
    ...history,
    { role: "user", content: `${passagesBlock(retrieved)}\n\nVisitor question: ${question}` },
  ]);
  if (!out || !out.grounded) return null;
  // Models sometimes misspell the brand ("Zoho Rides", "Zozo Rides"). Fix it before checking.
  out.answer = fixBrand(out.answer);

  // Approved answers' curated keywords count for the subject check ("laptop" → lost-item answer).
  const aliases = (id: string) => KNOWLEDGE.find((e) => e.id === id)?.keywords.join(" ") ?? "";
  // Every source the model was given, so a real quote credited to the wrong one still verifies.
  const given = [...allowed.keys()];
  const verdict = verifyAnswer(out.answer, out.evidence, sourceText, specificTerms(searcher, question), aliases, given);
  if (!verdict.ok) {
    console.warn(`[rykko] ${provider} answer rejected by verifier: ${verdict.reason}`);
    return null;
  }

  const links = verdict.sourceIds
    .map((id) => (KNOWN_IDS.has(id) ? KNOWLEDGE.find((e) => e.id === id)?.links[0] : linkFor(allowed.get(id)!)))
    .filter((l): l is RykkoLink => Boolean(l))
    .filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i)
    .slice(0, 3);

  return {
    mode: "ai",
    // Links come only from cited sources; strip any URL the model wrote anyway.
    answer: out.answer.replace(/https?:\/\/\S+/g, "").trim().slice(0, 1400),
    sourceIds: verdict.sourceIds.filter((id) => KNOWN_IDS.has(id)),
    followUpIds: out.follow_up_ids.filter((id) => KNOWN_IDS.has(id)).slice(0, 3),
    needsHuman: out.needs_human,
    links,
  };
}

/**
 * The AI layer is used only where the approved library can't answer: uncovered or unclear
 * questions, multi-part questions with a part no approved answer covers, and personal-account
 * questions with no general answer attached. A question the library answers gets that approved
 * (tested) text instantly and for free, however long it is.
 *
 * Why: Groq's free tier allows 200,000 tokens a day for this model, and one AI answer costs about
 * 3,000–5,000, so roughly 50 AI answers a day for the whole site (live testing, 2026-11-19). Spending
 * them on questions the library already answers left none for the ones it can't.
 */
function needsAi(question: string): boolean {
  // No published pet policy: the AI must not stretch the service-animal rule into a "yes".
  if (asksAboutPets(question)) return false;
  const r = resolve(question);
  switch (r.kind) {
    case "greeting":
    case "thanks":
    case "menu":
      return false;
    case "answer":
      return analyseParts(question).missed.length > 0;
    case "account":
      return !r.entry;
    default:
      // fallback, clarify: unless the website or Doc 02 already has a verified passage to quote word
      // for word, which is exact and checked, so the AI can't improve on it.
      return !pickSourcedPassage(getSearcher().searcher, question);
  }
}

/** Step 4: best verbatim passage from the website or Doc 02 guidance, or null. */
function sourcedAnswer(question: string): AiReply | null {
  const { searcher } = getSearcher();
  const picked = pickSourcedPassage(searcher, question);
  if (!picked) return null;
  const p = picked.passage;
  return {
    mode: "source",
    kind: p.kind,
    sourceId: p.id,
    title: p.kind === "doc" ? p.title : p.heading || p.title,
    text: picked.text,
    link: linkFor(p),
  };
}

export async function GET() {
  const { siteGeneratedAt } = getSearcher();
  const provider = aiProvider();
  return Response.json({
    ai: provider !== null,
    provider,
    model: provider ? aiModel(provider) : null,
    siteIndex: siteGeneratedAt,
    live: liveStatus(),
    sources: SOURCE_REGISTRY.map(({ id, label, status }) => ({ id, label, status })),
  });
}

export async function POST(request: Request) {
  if (rateLimited(clientKey(request))) return Response.json(RULES);

  let body: z.infer<typeof RequestSchema>;
  try {
    body = RequestSchema.parse(await request.json());
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Never trust the browser: redact again and re-run the safety gate server-side.
  const question = redactSensitive(body.text).text;
  if (isSafetyRisk(question)) return Response.json({ mode: "safety" } satisfies AiReply);

  const provider = aiProvider();
  if (provider && needsAi(question)) {
    const history: ChatTurn[] = body.history
      .slice(-MAX_HISTORY)
      .map((m) => ({ role: m.role, content: redactSensitive(m.text).text }));
    while (history.length > 0 && history[0].role !== "user") history.shift();
    try {
      const reply = await aiAnswer(provider, question, history);
      if (reply) return Response.json(reply);
    } catch (error) {
      if (error instanceof LlmError) console.error(`[rykko] ${error.message}`);
      else console.error("[rykko] AI answer failed", error instanceof Error ? error.message : error);
    }
  }

  // The approved answer library handles everything it recognises, including multi-part
  // questions it can answer part by part (rendered in the browser).
  if (resolve(question).kind !== "fallback" || multiPartAnswers(question).length > 0) return Response.json(RULES);

  return Response.json(sourcedAnswer(question) ?? RULES);
}
