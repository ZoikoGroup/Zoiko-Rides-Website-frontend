/**
 * Output verifier for AI answers (Doc 12 §04 "output verifier", §11 guardrails).
 * An AI answer is shown only if every evidence quote is found word for word in the cited
 * source, and every number, email or phone number in the answer also appears in those sources.
 */
import { normalizeForMatch, numericClaims, terms } from "./retrieval";

export type Evidence = { source_id: string; quote: string };

export type Verdict =
  | { ok: true; sourceIds: string[] }
  | { ok: false; reason: string };

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/g;

/**
 * Text for quote matching: the same words in the same order, ignoring commas and full stops.
 * A model that ends a quote with "." where the source continues with "," quoted it correctly
 * (live testing, 2026-11-19). Numbers are checked separately, so "3.5" losing its point here is fine.
 */
const wordsOnly = (s: string) =>
  normalizeForMatch(s)
    .replace(/[.,]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function verifyAnswer(
  answer: string,
  evidence: Evidence[],
  sourceText: (id: string) => string | undefined,
  /** The question's specific words (see specificTerms); each must appear in a cited source. */
  mustMention: string[] = [],
  /**
   * Extra words that count as "mentioned" for a cited source, e.g. an approved answer's curated
   * keywords ("laptop" for the lost-item answer). Used only for the subject check.
   */
  subjectAliases: (id: string) => string = () => "",
  /**
   * Every source the model was given. A quote credited to the wrong one of these (found word for
   * word in another) is credited to the source that really contains it, not rejected.
   */
  givenSourceIds: string[] = [],
): Verdict {
  if (!answer.trim()) return { ok: false, reason: "empty answer" };
  if (evidence.length === 0) return { ok: false, reason: "no evidence" };

  const cited: string[] = [];
  for (const e of evidence) {
    const text = sourceText(e.source_id);
    if (!text) return { ok: false, reason: `unknown source ${e.source_id}` };
    const quote = wordsOnly(e.quote);
    if (quote.length < 15 || quote.split(" ").length < 3) return { ok: false, reason: "quote too short" };
    let sourceId = e.source_id;
    if (!wordsOnly(text).includes(quote)) {
      // Live testing (2026-11-19): the model quoted an approved sentence word for word but named the
      // wrong source. The quote is real, so credit the source that actually contains it.
      const real = givenSourceIds.find((id) => wordsOnly(sourceText(id) ?? "").includes(quote));
      if (!real) return { ok: false, reason: `quote not in ${e.source_id}` };
      sourceId = real;
    }
    if (!cited.includes(sourceId)) cited.push(sourceId);
  }

  // Specific values are the most harmful hallucinations: each must exist in the cited sources.
  const sources = cited.map((id) => sourceText(id) ?? "").join(" ");
  const sourceNumbers = new Set(numericClaims(sources));
  const unsupported = numericClaims(answer).filter((n) => !sourceNumbers.has(n));
  if (unsupported.length > 0) return { ok: false, reason: `unsupported numbers ${unsupported.join(",")}` };

  const sourceEmails = new Set((sources.match(EMAIL) ?? []).map((s) => s.toLowerCase()));
  const badEmail = (answer.match(EMAIL) ?? []).find((m) => !sourceEmails.has(m.toLowerCase()));
  if (badEmail) return { ok: false, reason: "unsupported email" };

  // The sources must be about what was asked: "dog" answered from a "service animal" source fails.
  const citedTerms = new Set(terms(`${sources} ${cited.map((id) => subjectAliases(id)).join(" ")}`));
  const missing = mustMention.flatMap((w) => terms(w)).filter((t) => !citedTerms.has(t));
  if (missing.length > 0) return { ok: false, reason: `sources never mention: ${missing.join(", ")}` };

  // A flat "Yes"/"No" is a claim of its own: allowed only if a cited source says it.
  if (/^\s*yes\b/i.test(answer) && !/\byes\b|\byou can\b/i.test(sources))
    return { ok: false, reason: "unsupported yes" };
  if (/^\s*no\b/i.test(answer) && !/\b(no|not|n't|cannot|never)\b/i.test(sources))
    return { ok: false, reason: "unsupported no" };

  // "You won't be charged" / "there's no fee" is a promise about money: a cited source must make the
  // same kind of promise. Live testing (2026-11-17) saw "you won't be automatically charged for
  // reporting the item" built from a source that only says no specific fee can be promised.
  const promise = (s: string) => COST_PROMISE.test(s.replace(/[‘’`´]/g, "'").toLowerCase());
  if (promise(answer) && !promise(sources)) return { ok: false, reason: "unsupported cost promise" };

  // Every sentence must be built from the sources, not just sit next to a valid quote.
  // Curated answer keywords count here too ("Report the laptop…" for the lost-item answer).
  const badSentence = unsupportedSentence(answer, `${sources} ${cited.map((id) => subjectAliases(id)).join(" ")}`);
  if (badSentence) return { ok: false, reason: `unsupported sentence: "${badSentence.slice(0, 80)}"` };

  return { ok: true, sourceIds: cited };
}

/**
 * Connecting words an answer may use without a source ("check the app", "contact support").
 * Everything else in a sentence must appear in the cited sources.
 */
const ANSWER_GLUE = new Set(
  terms(
    "check app page website help center centre support team contact see visit use open find detail details " +
      "information info specific case question sorry please able sure also link below above trip ride rides " +
      "account review request option options available usually typically generally best way step steps",
  ),
);

/** Promises that something costs nothing: "won't be charged", "no fee", "free of charge". */
const COST_PROMISE =
  /\b(won't|will not|wouldn't|would not|not|never|aren't|isn't) (be )?(\w+ )?(charged|billed)\b|\bno (extra |additional |hidden )?(charge|fee|cost)s?\b|(?<!feel )\bfree\b|\bdo(es)?(n't| not) (cost|incur)\b|\bat no cost\b/;

/** Min share of a sentence's content words that must come from the sources. */
const SENTENCE_SUPPORT = 0.75;

export function unsupportedSentence(answer: string, sources: string): string | null {
  const sourceTerms = new Set(terms(sources));
  const sentences = answer.match(/[^.!?]+[.!?]*/g) ?? [answer];
  for (const s of sentences) {
    const content = [...new Set(terms(s))].filter((t) => !ANSWER_GLUE.has(t));
    if (content.length <= 2) continue; // too short to carry a claim ("Yes.", "Sorry about that.")
    const found = content.filter((t) => sourceTerms.has(t)).length;
    if (found / content.length < SENTENCE_SUPPORT) return s.trim();
  }
  return null;
}

/**
 * Corrects the brand name when a model misspells it. Live testing (2026-11-17) saw "Zoho Rides"
 * and "Zozo Rides". Any Z-word directly before "Rides" becomes "Zoiko", as do the known
 * standalone misspellings.
 */
export function fixBrand(text: string): string {
  return text
    .replace(/\bZ[a-z]{2,5}(?=\s+Rides\b)/g, "Zoiko")
    .replace(/\b(Zoho|Zozo|Zoico|Zoyko|Zoko)\b/g, "Zoiko");
}
