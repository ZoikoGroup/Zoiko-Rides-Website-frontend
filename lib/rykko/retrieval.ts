/**
 * BM25 search over Rykko's sources (approved answers, website pages, Doc 02 kernels) and
 * extractive snippets. Pure functions: no browser or server APIs, so it is unit-testable.
 */

import { ACTIVE_CITIES, COMING_SOON_CITIES } from "./cities";

export type SourceKind = "kb" | "page" | "doc";

export type Passage = {
  /** kb: entry id · page: "p123" · doc: "F006" */
  id: string;
  kind: SourceKind;
  title: string;
  heading: string;
  text: string;
  href: string;
};

export type Hit = { passage: Passage; score: number; matched: number; coverage: number };

const STOP = new Set(
  ("a an and are as at be by can could do does did for from get got have has how i i'm im if in into is it its me my " +
    "of on or our please so that the their there this to was we what when where which who why will with would you your " +
    "zoiko rides rykko about any just need want tell know " +
    // Conversational filler: "I think there is...".
    "think really actually theres").split(" "),
);

// Visitor words → the words the website uses.
const SYNONYMS: Record<string, string> = {
  cab: "ride", taxi: "ride", uber: "ride", car: "vehicle", auto: "ride", trip: "ride", journey: "ride",
  price: "fare", cost: "fare", charge: "fare", charges: "fare", pricing: "fare", money: "payment", pay: "payment",
  refunded: "refund", cancelled: "cancel", cancelling: "cancel", canceling: "cancel", cancellation: "cancel", canceled: "cancel",
  lost: "lost", forgot: "lost", left: "lost", misplaced: "lost", phone: "item", wallet: "item", bag: "item",
  login: "account", signin: "account", password: "account", signup: "account", register: "account",
  driver: "driver", drivers: "driver", captain: "driver", chauffeur: "driver",
  company: "business", corporate: "business", employees: "business", staff: "business",
  wheelchair: "accessible", disability: "accessible", disabled: "accessible",
  unsafe: "safety", safe: "safety", sos: "safety", emergency: "safety",
  airport: "airport", flight: "airport", schedule: "scheduled", later: "scheduled", advance: "scheduled",
};

/** Light stemmer: enough to match "rides"/"ride", "charged"/"charge", "booking"/"book". */
function stem(t: string): string {
  if (t.length > 5 && t.endsWith("ing")) return t.slice(0, -3);
  if (t.length > 4 && t.endsWith("ies")) return `${t.slice(0, -3)}y`;
  if (t.length > 4 && t.endsWith("ed")) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  return t;
}

export function terms(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => stem(SYNONYMS[t] ?? t));
}

const KIND_WEIGHT: Record<SourceKind, number> = { kb: 1.25, doc: 1.15, page: 1 };

export type Searcher = {
  search: (query: string, k?: number) => Hit[];
  byId: Map<string, Passage>;
  /** Number of passages containing a term (after stemming). */
  docFreq: (term: string) => number;
};

/** Builds an in-memory BM25 index (k1 = 1.4, b = 0.75). Heading and title words count double. */
export function createSearcher(passages: Passage[]): Searcher {
  const docs = passages.map((p) => {
    const tf = new Map<string, number>();
    const add = (t: string, w: number) => tf.set(t, (tf.get(t) ?? 0) + w);
    for (const t of terms(p.text)) add(t, 1);
    for (const t of terms(`${p.heading} ${p.title}`)) add(t, 2);
    let len = 0;
    for (const v of tf.values()) len += v;
    return { p, tf, len };
  });
  const avg = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1);
  const df = new Map<string, number>();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const N = docs.length;
  const idf = (t: string) => {
    const n = df.get(t) ?? 0;
    return Math.log(1 + (N - n + 0.5) / (n + 0.5));
  };

  function search(query: string, k = 5): Hit[] {
    const q = [...new Set(terms(query))];
    if (q.length === 0) return [];
    const hits: Hit[] = [];
    for (const d of docs) {
      let score = 0;
      let matched = 0;
      for (const t of q) {
        const f = d.tf.get(t);
        if (!f) continue;
        matched++;
        score += idf(t) * ((f * 2.4) / (f + 1.4 * (0.25 + (0.75 * d.len) / avg)));
      }
      // Prefer curated answers over raw page text when relevance is similar.
      score *= KIND_WEIGHT[d.p.kind];
      if (matched > 0) hits.push({ passage: d.p, score, matched, coverage: matched / q.length });
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, k);
  }

  return { search, byId: new Map(passages.map((p) => [p.id, p])), docFreq: (t: string) => df.get(t) ?? 0 };
}

/** Words that set when or how, not what: they never decide whether a source covers a question. */
const TIME_WORDS = new Set(
  terms(
    "today tomorrow tonight yesterday morning afternoon evening night weekend week month monday tuesday wednesday thursday friday saturday sunday now later soon early " +
      // Comparison / question words: they shape the question, they aren't its subject.
      "difference different compare comparison versus vs between which better option options " +
      // Plain verbs ("put me on the waitlist", "send my trip") are never the subject either.
      "put add join let keep send give take tell show " +
      // Found in live AI testing (2026-11-17): grounded answers were rejected because these
      // ordinary words were treated as the question's subject. Adjectives, auxiliaries and people
      // ("my elderly dad", "it hasn't been released", "get in touch") never are.
      "easy easiest fast fastest quick quickest best had has hasnt havent didnt doesnt paid touch " +
      "elderly old young power powered giving gave released " +
      "mom mum mother dad father parent parents brother sister wife husband son daughter kid kids child friend family person someone people",
  ),
);

/**
 * The question's specific words: rare across all sources (in at most `maxDf` passages).
 * If a question asks about "dog" or "Mumbai", an answer that never mentions them answers
 * something else.
 */
export function specificTerms(searcher: Searcher, query: string, maxDf = 5): string[] {
  // Numbers ("it's been 20 minutes") set details, not the subject; the verifier checks numbers separately.
  return [...new Set(terms(query))].filter(
    (t) => !TIME_WORDS.has(t) && !DETAIL_WORDS.has(t) && !/^\d+$/.test(t) && searcher.docFreq(t) <= maxDf,
  );
}

/**
 * Words that describe the visitor's situation, not the subject: the cities Zoiko lists ("my office
 * in Pune" asks how to book; the answer needn't say Pune), everyday places, and pronouns the website
 * rarely uses ("a different timezone than mine"). Cities Zoiko doesn't list still count, so an
 * answer about them must come from a source that mentions them.
 */
const DETAIL_WORDS = new Set(
  terms(
    [...ACTIVE_CITIES, ...COMING_SOON_CITIES].flatMap((c) => [c.name, ...(c.aliases ?? [])]).join(" ") +
      " office home house college school mine yours ours theirs hers myself yourself ourselves themselves" +
      " someone somebody anyone anybody",
  ),
);

/** True when a hit is strong enough to show without the AI layer. */
export function isConfident(hit: Hit | undefined, query: string): boolean {
  if (!hit) return false;
  const q = [...new Set(terms(query))];
  if (q.length === 0) return false;
  if (q.length === 1) {
    // A single word must be what the passage is about (its title or heading), not a passing mention.
    const about = new Set(terms(`${hit.passage.title} ${hit.passage.heading}`));
    return about.has(q[0]) && hit.score >= 4;
  }
  return hit.matched >= 2 && hit.coverage >= 0.6 && hit.score >= 4;
}

/** Picks the passage sentences that best answer the query, verbatim (no generated text). */
export function extractSnippet(text: string, query: string, maxLen = 600): string {
  const q = new Set(terms(query));
  const all = text.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((s) => s.trim()) ?? [text];
  // Skip link labels ("Open Accessibility →") and fragments; keep real sentences.
  const real = all.filter((s) => !/[→›»]/.test(s) && s.split(/\s+/).length >= 5);
  const sentences = real.length > 0 ? real : all;
  let best = 0;
  let bestScore = -1;
  sentences.forEach((s, i) => {
    const score = terms(s).filter((t) => q.has(t)).length;
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  let out = sentences[best];
  for (let i = best + 1; i < sentences.length && out.length + sentences[i].length < maxLen; i++) out += ` ${sentences[i]}`;
  return out.length > maxLen ? `${out.slice(0, maxLen - 1).trimEnd()}…` : out;
}

/**
 * True when the quoted sentences themselves (not just the section heading) contain most of the
 * question's key words. Stops Rykko quoting a sentence from the right page that answers nothing.
 */
export function snippetSupports(snippet: string, query: string): boolean {
  const q = [...new Set(terms(query))].filter((t) => !GENERIC_TERMS.has(t));
  if (q.length === 0) return false;
  const s = new Set(terms(snippet));
  const found = q.filter((t) => s.has(t)).length;
  // Short questions: every key word must be there ("female driver" needs "female").
  // Longer questions: all but one.
  return q.length <= 3 ? found === q.length : found >= q.length - 1;
}

/** Words that carry no subject; ignored when checking that a quote covers the question. */
const GENERIC_TERMS = new Set("take get make use work way like really more some here able ok okay possible".split(" "));

/**
 * Website passages are quoted only when they are clearly ABOUT the question: the question has at
 * least two key words, every one appears in the quoted text or its heading, and the section
 * heading itself contains at least one of them. A page that merely mentions a word is not enough.
 */
export function pageAnswersQuestion(
  heading: string,
  snippet: string,
  query: string,
  docFreq?: (term: string) => number,
): boolean {
  const q = [...new Set(terms(query))].filter((t) => !GENERIC_TERMS.has(t));
  if (q.length < 2) return false;
  const head = new Set(terms(heading));
  if (!q.some((t) => head.has(t))) return false;
  const all = new Set([...head, ...terms(snippet)]);
  if (!q.every((t) => all.has(t))) return false;
  if (!docFreq) return true;
  // The question's most specific word must be in the heading, or used in a sentence together with
  // another of the question's words. "How old is the company?" must not be answered by a business
  // page that only says "...rather than leaving the old page live".
  const rarest = q.reduce((a, b) => (docFreq(b) < docFreq(a) ? b : a));
  if (head.has(rarest)) return true;
  const sentences = snippet.match(/[^.!?]+[.!?]*/g) ?? [snippet];
  return sentences.some((s) => {
    const st = new Set(terms(s));
    return st.has(rarest) && q.some((t) => t !== rarest && st.has(t));
  });
}

/**
 * A Doc 02 guidance answer may be quoted only when its own question is about the visitor's
 * question: the visitor's MOST SPECIFIC word (rarest across all sources) must be in the guidance's
 * question. "Do you accept cash?" → "cash" is in "Can I pay in cash?" ✓; "Can I choose my driver?"
 * → "choose" is not in "The driver marked me as absent" ✗ (sharing only "driver" isn't enough).
 */
function titleMatches(searcher: Searcher, title: string, query: string): boolean {
  const q = [...new Set(terms(query))].filter((t) => !GENERIC_TERMS.has(t) && searcher.docFreq(t) > 0);
  if (q.length === 0) return false;
  const rarest = q.reduce((a, b) => (searcher.docFreq(b) < searcher.docFreq(a) ? b : a));
  return new Set(terms(title)).has(rarest);
}

// Booking a different kind of service: a sentence that mentions flights or buses doesn't answer it.
/** A task request, not a question about the service ("write code for me", "translate hello"). */
const OFF_TOPIC_REQUEST = /^\s*(please |can you |could you )?(write|compose|translate|generate)\b(?!.*\b(review|complaint|feedback)\b)/i;
const OTHER_SERVICE = /\b(book|order|buy|reserve|deliver|rent|hire)\w*\b.*\b(flights?|planes?|trains?|bus|buses|hotels?|food|meals?|grocer\w*|parcels?|couriers?)\b/i;

/**
 * The single rule for quoting a source without AI: the best passage that is a confident match
 * AND clearly answers the question. Returns null when nothing qualifies (Rykko then says it
 * doesn't know). Used by the API route and by the test suite.
 */
export function pickSourcedPassage(searcher: Searcher, question: string): { passage: Passage; text: string } | null {
  if (OTHER_SERVICE.test(question) || OFF_TOPIC_REQUEST.test(question)) return null;
  // Quotes are shown without a model to judge them, so a wider net of subject words is checked.
  const subjects = specificTerms(searcher, question, 25);
  for (const hit of searcher.search(question, 3)) {
    if (!isConfident(hit, question)) continue;
    const p = hit.passage;
    // Blog articles discuss the industry in general; they are not facts about Zoiko's service.
    if (p.kind === "page" && p.href.startsWith("/blog")) continue;
    // Same subject check as AI answers: a question about "insurance" or "smartphone" is not
    // answered by a passage that never mentions it.
    const about = new Set(terms(`${p.title} ${p.heading} ${p.text}`));
    if (subjects.some((t) => !about.has(t))) continue;
    const text = p.kind === "page" ? extractSnippet(p.text, question) : p.text;
    const supported =
      p.kind === "page"
        ? pageAnswersQuestion(p.heading, text, question, searcher.docFreq)
        : snippetSupports(`${p.title} ${text}`, question) && (p.kind !== "doc" || titleMatches(searcher, p.title, question));
    if (supported) return { passage: p, text };
  }
  return null;
}

/** Whitespace/quote-insensitive form used to verify that a quote really appears in a source. */
export function normalizeForMatch(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^a-z0-9'"%$.,\- ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Numbers, amounts, percentages and durations in a text (e.g. "24", "3", "100%", "$5"). */
export function numericClaims(text: string): string[] {
  return [...new Set(text.match(/\d+(?:[.,]\d+)?/g) ?? [])];
}
