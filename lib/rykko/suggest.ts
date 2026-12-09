/**
 * Type-ahead suggestions: while the visitor types, the approved questions that best match what
 * they have typed so far. Tapping one gives that approved answer straight away. Pure function,
 * runs in the browser and in tests.
 */
import { KNOWLEDGE } from "./knowledge";
import { asksAboutPets } from "./intents";
import { isSafetyRisk } from "./safety";
import type { KnowledgeEntry } from "./types";

const STOP = new Set(
  "a an and are as at be by can could do does for from have how i im in is it its me my of on or our so the to was we what when where which who why will with you your zoiko rides ride rykko please".split(
    " ",
  ),
);
const MIN_CHARS = 3;
const MAX_SUGGESTIONS = 3;
const MIN_SHARE_OF_BEST = 0.6;

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

type Indexed = { entry: KnowledgeEntry; vocab: string[]; phrases: string[]; own: Set<string> };
let index: Indexed[] | null = null;
function getIndex(): Indexed[] {
  index ??= KNOWLEDGE.map((entry) => {
    const phrases = [entry.question, entry.chip ?? "", ...entry.keywords].map((p) => words(p).join(" ")).filter(Boolean);
    const own = new Set(words(`${entry.question} ${entry.chip ?? ""}`));
    return { entry, phrases, own, vocab: [...new Set(phrases.flatMap((p) => p.split(" ")))] };
  });
  return index;
}

/**
 * Up to three approved questions for the text typed so far. Every meaningful word must match the
 * start of a word the answer uses (the last word may still be half-typed). Nothing is suggested for
 * very short input, or when the text may describe an emergency: then the visitor should send it
 * and get safety help, not pick a topic.
 */
export function suggestQuestions(typed: string): KnowledgeEntry[] {
  const text = typed.trim();
  // No pet policy is published, so a pet question gets no topic suggestions (see asksAboutPets).
  if (text.length < MIN_CHARS || isSafetyRisk(text) || asksAboutPets(text)) return [];
  const all = words(text);
  const toks = all.filter((t) => !STOP.has(t));
  if (toks.length === 0) return [];
  const joined = all.join(" ");

  const scored = getIndex()
    .map(({ entry, vocab, phrases, own }) => {
      let score = 0;
      for (const t of toks) {
        // A word in the answer's own question counts most ("airport" → the airport answers first).
        if ([...own].some((w) => w.startsWith(t))) score += 3;
        else if (vocab.includes(t)) score += 2;
        else if (t.length >= 2 && vocab.some((v) => v.startsWith(t))) score += 1;
        else return null; // a word this answer never uses: not a match
      }
      // The whole typed phrase appears in one of the answer's own phrases: strongest signal.
      if (joined.length >= 4 && phrases.some((p) => p.includes(joined))) score += 3;
      return { entry, score };
    })
    .filter((r): r is { entry: KnowledgeEntry; score: number } => r !== null)
    .sort((a, b) => b.score - a.score);

  // Drop matches far weaker than the best one: three good suggestions beat one good and two odd.
  const best = scored[0]?.score ?? 0;
  return scored
    .filter((r) => r.score >= best * MIN_SHARE_OF_BEST)
    .slice(0, MAX_SUGGESTIONS)
    .map((r) => r.entry);
}
