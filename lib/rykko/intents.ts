/**
 * Rule-based intent matching (Doc 12 "deterministic reference mode").
 * Maps free text to a knowledge entry without any AI service.
 */
import { findCity } from "./cities";
import { KNOWLEDGE } from "./knowledge";
import type { KnowledgeEntry } from "./types";

export type Resolution =
  | { kind: "answer"; entry: KnowledgeEntry }
  | { kind: "clarify"; entries: KnowledgeEntry[] }
  | { kind: "greeting" }
  | { kind: "thanks" }
  | { kind: "menu" }
  | { kind: "account"; entry?: KnowledgeEntry }
  | { kind: "fallback"; related?: KnowledgeEntry[] };

const STOPWORDS = new Set(
  "a an and are as at be by can could do does for from get got have how i i'm im in is it its me my of on or our please so that the there this to was we what when where which who why will with you your zoiko rides ride rykko".split(
    " ",
  ),
);

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    // Brand names typed as one word or misspelled: "zoikoRides", "zoiko-rides", "zoikoride", "zoico".
    .replace(/\bzoi[kc]o\s?rides?\b/g, "zoiko rides")
    .replace(/\bzoico\b|\bzoyko\b|\bzoko\b/g, "zoiko")
    .replace(/\brykk?o\b|\brikko\b|\briko\b/g, "rykko")
    .replace(/\s+/g, " ")
    .trim()
    .replace(...CANON_RE);
}

/**
 * One spelling per meaning, applied to questions AND keywords, so a new way of saying the same
 * thing matches without a new keyword for every phrasing: "billed" = "charged", "my card got
 * rejected" = "failed", "licence" = "license", "unable to log in" = "cant login". Also common typos.
 */
const CANON: [string, string][] = [
  ["wheres", "where is"],
  ["cannot|can not|unable to|not able to", "cant"],
  ["cant remember", "forgot"],
  ["log ?into|log in|sign ?into|sign in|signin", "login"],
  ["licen[cs]es?|licenced|licensed", "license"],
  ["billed", "charged"],
  ["declined|rejected|unsuccessful|did not go through|didnt go through|not going through", "failed"],
  ["pay ?day|paycheck", "payout"],
  ["increased|gone up|got higher", "went up"],
  ["travell?ers?", "rider"],
  ["wheel chair", "wheelchair"],
  // Texting shorthand: "cn u help", "what r ur fees", "wanna cancel", "hw do i bok".
  ["u", "you"],
  ["ur", "your"],
  ["r", "are"],
  ["cn", "can"],
  ["hw", "how"],
  ["wat|wht", "what"],
  ["whr", "where"],
  ["wit|wid", "with"],
  ["bok|buk", "book"],
  ["wanna", "want to"],
  ["gimme", "give me"],
  ["pls|plz|plzz", "please"],
  ["acc|acct", "account"],
  ["pymt|pmt", "payment"],
  ["abt", "about"],
  ["tmrw|tmr|tmrrw", "tomorrow"],
  // Typos seen in real chats.
  ["recieve", "receive"],
  ["re?cie?pt|reciept|reciet", "receipt"],
  ["itme|iteam", "item"],
  ["cancell|cancl|cancle", "cancel"],
  ["paymet|paymnt|payemnt", "payment"],
  ["refound|refnd|refudn", "refund"],
  ["safty|saftey", "safety"],
  ["drver|dirver|drivr", "driver"],
  ["boking|bookng|bokking", "booking"],
];
const CANON_EXACT = CANON.map(([from, to]) => [new RegExp(`^(${from})$`), to] as const);
const CANON_RE: [RegExp, (m: string) => string] = [
  new RegExp(`\\b(${CANON.map(([from]) => from).join("|")})\\b`, "g"),
  (m: string) => CANON_EXACT.find(([re]) => re.test(m))?.[1] ?? m,
];

function tokens(text: string): string[] {
  return normalize(text)
    .split(" ")
    .filter((t) => t && !STOPWORDS.has(t));
}

/** Levenshtein distance, capped for speed; used to forgive small typos. */
function withinOneEdit(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

const GREETING = /^(hi|hello|hey|hiya|good (morning|afternoon|evening)|namaste|yo)\b/;
const THANKS = /^(thanks|thank you|thx|ty|cheers|shukriya|dhanyavaad|dhanyavad|dhanyawad|great thanks|ok thanks|okay thanks|i (love|like) (this|the|your) (app|service|chat))\b|^(you are|youre|u r|ur|that was|thats|this is|you were) (very |so |really |super )?(helpful|great|awesome|amazing|useful)( thanks| thank you)?( so much)?$/;

/**
 * Polite openers that carry no question: "Hello Rykko, I was wondering whether...", "Hey, quick
 * question: ...". They are removed before matching so the real question is answered, not "hello".
 */
const PREAMBLE =
  /^((hi|hello|hey|hiya|yo|namaste|good (morning|afternoon|evening))( there)?( rykko| team| zoiko( rides)?)?|quick question|quick one|one quick question|one question|a question|i have a question|just wondering|i (was|am) wondering (whether|if)?|im wondering (whether|if)?|i wonder (whether|if)|id like to know|i would like to know|(can|could) you (please )?tell me|please tell me|(can|could) you please|please|kindly|is there any way to|im writing to|i am writing to)\b\s*/;

function stripPreamble(norm: string): string {
  let out = norm;
  for (let i = 0; i < 4; i++) {
    const next = out.replace(PREAMBLE, "").trim();
    if (next === out) break;
    out = next;
  }
  return out;
}
const MENU = /^(menu|main menu|start over|restart|back|go back|home|options|topics|(go )?back to (the )?(main )?menu|show (me )?(the |all )?(options|topics))$/;
const ACCOUNT =
  // "my account" alone is NOT here: "is my account secure" / "delete my account" are general questions.
  /\bhow much (did )?i (spent|spend|paid)\b|\bwhat i (paid|spent) (for|on) my\b|\bmy (last|past|recent) ([0-9]+ )?(trips|rides)\b|\b(status of|check|where is|(?<!you )track) my\b|\bmy (refund|charge|receipt|order)\b|\b(was|been|got) charged\b|\bwhere is (my|the) driver\b|\bmy (account |wallet )?balance\b|\b(refu?n?d|payment|booking|trip) status\b/;

/** Not a Zoiko Rides question: "write code for me", "translate hello", bike or rickshaw rides. */
const OFF_TOPIC =
  /\b(rent|hire|book) (a )?(car|cab|taxi|vehicle) with (a )?(driver|chauffeur)\b|\bchauffeur\b|\bfor (a |the )?(full|whole) day\b|^(?!.*\b(drive for|driver|drivers)\b).*\b(rent|hire)\b.*\bfor (a|one|the|[0-9]+) (day|days|week|weeks|month|months|hour|hours)\b|\bself drive\b|^(please |can you |could you )?(write|compose|translate|generate)\b(?!.*\b(review|complaint|feedback)\b)|\b(bike|scooter|rickshaw) (rides?|taxis?)\b|\b(kids?|child|childrens?|baby|infant|booster) (car )?seats?\b|\bhow old are you\b|\b(work|job|jobs|careers?) at zoiko\b/;

/** The thing being booked is not a ride: "book a flight", "order food", "reserve a hotel". */
const OTHER_SERVICE =
  /\b(book|order|reserve|buy|get)\s+(me\s+)?(a\s+|an\s+|some\s+)?(flights?|plane tickets?|planes?|trains?|bus|buses|hotels?|rooms?|food|meals?|groceries|parcels?|couriers?|tickets?)\b/;

/** "Are you in New York?", "do you operate in India?": always the coverage answer (never a guess about a city). */
const COVERAGE =
  /\b(are you (in|available in|operating in)|do you (operate|work|serve|run) in|is (zoiko|it|this) available in|is zoiko( rides)? in|available in my|launch(ing)? in|coming to my|operate in my|will you (come|launch|expand) (to|in)|(can i |could i )?use (zoiko|it|the app)( rides)? (in|there)|^available in|service (is )?(available )?in|mein service|service hai|(is|are) [a-z]+( [a-z]+)? live yet|do you cover|is there zoiko in|zoiko (available|live) in)\b/;

/**
 * "How it works", "how zoiko rides works", "how does this work": asking how the service works.
 * Matched when the question has nothing but these words, so "how does it work for drivers" is not.
 */
const HOW_IT_WORKS_WORDS = new Set(
  ("how does do did is it this that zoiko rides ride rykko works work working worked operate operates operating " +
    "of the app service platform website so explain process basically exactly actually please tell me about whole " +
    "can you").split(" "),
);
function asksHowItWorks(norm: string): boolean {
  return /\b(works?|working|operates?|operating)\b/.test(norm) && norm.split(" ").every((w) => HOW_IT_WORKS_WORDS.has(w));
}

/**
 * Pets ("can I bring my dog?"). The website publishes no pet policy, only that service animals can
 * be requested as an accessibility need, so a pet question must never get an AI "yes".
 */
const PETS = /\b(dogs?|puppy|puppies|cats?|kittens?|pets?|parrots?|birds?|rabbits?|hamsters?|goldfish|fish|animals?)\b/;
const SERVICE_ANIMAL = /\b(service|guide|assistance|support|seeing eye) (animals?|dogs?)\b/;
export function asksAboutPets(text: string): boolean {
  const norm = normalize(text);
  return PETS.test(norm) && !SERVICE_ANIMAL.test(norm);
}

const LIVE_TRIP =
  /\bwhere is (my|the) driver\b|\bwhere (my|the) driver is\b|(?<!you )\btrack my\b|(?<!you )\btrack the (car|cab|taxi|ride|driver)\b|\b(has|have) my (complaint|report|case|ticket) been\b|\bmy (complaint|case|ticket) status\b|\bmy (ride|driver|cab|taxi) is (late|delayed|not here)\b|\bhas my (driver|ride|cab|taxi) (arrived|come|reached)\b|\bstatus of my\b|\bmy (driver|cab|taxi|ride|car) on (the|its|his|her|their) way\b|\bhow far (away )?is my\b|\blook up my\b|\bhas (the )?driver found my\b|\b(did|has) my [a-z]+( [a-z]+)? (get|been) (reviewed|approved|resolved|answered)\b|\bhas support (replied|responded|answered)\b|\bdriver (is )?not picking up\b|\bmy driver is lost\b|\bdriver (keeps|is) calling\b/;

/**
 * Words that carry no subject on their own ("take", "get"...). They don't count when measuring
 * how much of a question an answer covers. Words like "many", "much" and "long" DO count:
 * they ask for a specific value, and an answer that doesn't address them hasn't answered.
 */
const GENERIC = new Set(
  ("take get make use does work works working worked way like want need please plz pls also just really more some here able ok okay " +
    "possible tell know explain info information details me us any should could would yesterday today tonight " +
    "now still happened happen happens help guide hey hi hello exactly actually basically right whats hows wheres " +
    "am go going getting very because during let had last took month needs see before " +
    // Conversational filler in longer, natural questions ("I think I left...", "I'm new here", "it keeps saying").
    "think something anything new first whole keeps keep keeps saying says said wondering wonder question " +
    "interested sure kindly dont doesnt cant wont im ive id love dropped " +
    // Other words for "ride" (itself a stopword): "book a cab for my parents" is about booking for someone.
    "cab cabs taxi taxis " +
    // Places in a trip description don't change what is being asked ("from my house to the mall").
    "house home mall place downtown city town " +
    // Hinglish helper words ("ride cancel kaise kare", "refund kab milega").
    "kaise kare karna karu hai kya kab milega mera meri mujhe ka ki ke se mein gaya hoga").split(" "),
);

/**
 * Grammar and Hinglish helper words that show up in longer, natural questions ("but", "if",
 * "instead", "chahiye", "liye", "nahi aa raha"). They never name a topic. A word that some answer
 * uses in its keywords ("what if", "only have a bike") is never treated as filler.
 */
const GRAMMAR = new Set(
  ("chahiye pe liye kar sakte sakta sakti mere karte karni karna hain kitna kitne lagega aayega aayenge tak dikh raha rahi rahe " +
    "ho hua hui ab ek baar ne ko bhi aur ya wala wali kuch abhi aa aya aaya aati aata hota hoti hote padega batao bata " +
    "nahi phir hu hun hoon kaun kaunsa lagenge lagega milegi milega milta milti hogi hoga paas saath kitni kahan sab " +
    "but if up after instead one out has through nothing about than been then their them him her he she his " +
    "hers its theyre these those all each every both once already yet even though since until while again only too ever " +
    "theres heres thats isnt wasnt didnt havent hasnt arent werent so lot lots bit literally " +
    "gets got say put away into onto via per kind sort guys asap yo hey ok okay super sucks").split(" "),
);
/** Every word used in any answer's keywords: a grammar word there carries meaning. */
const KEYWORD_WORDS = new Set(KNOWLEDGE.flatMap((e) => e.keywords.flatMap((k) => normalize(k).split(" "))));
const isFiller = (t: string) => GENERIC.has(t) || (GRAMMAR.has(t) && !KEYWORD_WORDS.has(t));

const FILLER_TYPOS = ["ride", "rides", "zoiko", "rykko"];
/** Real words one letter away from "ride" that must NOT be read as a typo of it ("my driver was rude"). */
const NOT_TYPOS = new Set(["rude", "rode", "side", "wide", "hide", "ride", "rider", "bride", "pride"]);

type Scored = { score: number; covered: Set<string> };

function scoreEntry(entry: KnowledgeEntry, norm: string, toks: string[]): Scored {
  let score = 0;
  const covered = new Set<string>();
  const padded = ` ${norm} `;

  for (const raw of entry.keywords) {
    const kw = normalize(raw);
    if (!kw) continue;
    if (kw.includes(" ")) {
      if (padded.includes(` ${kw} `)) {
        score += 2 + kw.split(" ").length;
        for (const w of kw.split(" ")) covered.add(w);
      }
      continue;
    }
    for (const t of toks) {
      if (t === kw) {
        score += 2;
        covered.add(t);
        break;
      }
      if (kw.length >= 4 && t.length >= 4 && (t.startsWith(kw) || kw.startsWith(t))) {
        score += 1.25;
        covered.add(t);
        break;
      }
      if (kw.length >= 5 && t.length >= 5 && withinOneEdit(t, kw)) {
        score += 1.75;
        covered.add(t);
        break;
      }
    }
  }

  const qToks = new Set(tokens(entry.question));
  for (const t of toks) {
    if (qToks.has(t)) {
      score += 0.75;
      covered.add(t);
    } else if (t.length >= 5 && [...qToks].some((q) => q.length >= 5 && withinOneEdit(t, q))) {
      // Typo of a word in the entry's own question ("drivr" → "drive").
      score += 0.5;
      covered.add(t);
    }
  }

  return { score, covered };
}

/** The question's meaningful words: no filler, numbers/times, or typos of filler words ("ryde"). */
function contentTokens(toks: string[]): string[] {
  return [
    ...new Set(
      toks.filter(
        (t) =>
          !isFiller(t) &&
          !/^\d+(am|pm|st|nd|rd|th)?$/.test(t) && // numbers and times ("6am", "20") set details, not the topic
          !(!NOT_TYPOS.has(t) && FILLER_TYPOS.some((f) => withinOneEdit(t, f))),
      ),
    ),
  ];
}

/** Share of the question's meaningful words that the entry covers (1 = every word). */
function coverageOf(covered: Set<string>, toks: string[]): number {
  const content = contentTokens(toks);
  if (content.length === 0) return covered.size > 0 ? 1 : 0;
  return content.filter((t) => covered.has(t)).length / content.length;
}

const MIN_SCORE = 1.75;
/**
 * An answer is given only when it covers at least this share of the question's meaningful words.
 * "Can I book a bus?" matches "book" but not "bus": coverage 0.5, so Rykko says it isn't sure
 * instead of answering a different question.
 */
const MIN_COVERAGE = 0.6;
/** An account-style question only gets a general answer attached when the match is strong. */
const ACCOUNT_ANSWER_SCORE = 4;

export function resolve(input: string): Resolution {
  const norm = normalize(input);
  if (!norm) return { kind: "fallback" };

  if (MENU.test(norm)) return { kind: "menu" };

  // "Hello Rykko, quick question: do you accept Google Pay?" → answer the question, not the hello.
  const body = stripPreamble(norm);
  if (body && body !== norm) return resolve(body);

  const toks = tokens(norm);
  const ranked = KNOWLEDGE.map((entry) => {
    const s = scoreEntry(entry, norm, toks);
    return { entry, score: s.score, coverage: coverageOf(s.covered, toks) };
  })
    .filter((r) => r.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score);
  // Only entries that cover the question are allowed to answer it.
  const strong = ranked.filter((r) => r.coverage >= MIN_COVERAGE);

  // Praise is not a question about the app ("i love this app" must not get the download answer).
  if (THANKS.test(norm) && /^i (love|like)\b/.test(norm)) return { kind: "thanks" };

  // Booking another kind of service ("can I book a flight / a bus / a hotel"): not something we answer.
  if (OTHER_SERVICE.test(norm) || OFF_TOPIC.test(norm)) return { kind: "fallback" };

  if (COVERAGE.test(norm)) {
    const id = /\b(launch|coming to)/.test(norm) ? "waitlist" : "where-we-operate";
    const entry = KNOWLEDGE.find((e) => e.id === id);
    if (entry) return { kind: "answer", entry };
  }

  // "what can't you do?", "what are your limits": the assistant's limits. Every word in "what can't
  // you do" is filler for the keyword matcher, so it needs its own rule.
  if (/\bwhat (cant|cannot|can not) (you|rykko) (do|help|answer)\b|\bwhat (are|r) (your|rykkos) limit/.test(norm)) {
    const entry = KNOWLEDGE.find((e) => e.id === "rykko-limits");
    if (entry) return { kind: "answer", entry };
  }

  if (asksHowItWorks(norm)) {
    // "How does Rykko work?" / "how do you work?" ask about the assistant itself.
    const aboutRykko = /\brykko\b/.test(norm) || (/\byou\b/.test(norm) && !/\bzoiko\b/.test(norm));
    const entry = KNOWLEDGE.find((e) => e.id === (aboutRykko ? "about-rykko" : "what-is-zoiko"));
    if (entry) return { kind: "answer", entry };
  }

  // "Can my family track my ride?" asks about trip sharing, not for this visitor's live trip.
  const sharing =
    /\b(family|friends?|someone|contacts?|parents?|others?|brother|sister|mom|mum|mother|dad|father|husband|wife|partner|spouse) (can |to )?(track|follow|see)\b|\bif i share\b|\bshare (my )?(trip|ride|location)\b/.test(
      norm,
    );
  // "Is my driver on the way?", "how far is my cab?": only the app can see a live trip.
  if (LIVE_TRIP.test(norm) && !sharing) return { kind: "account" };
  if (ACCOUNT.test(norm) && !sharing) {
    // Live trip questions can't be answered on the website at all.
    if (LIVE_TRIP.test(norm)) return { kind: "account" };
    const best = strong[0];
    return { kind: "account", entry: best && best.score >= ACCOUNT_ANSWER_SCORE ? best.entry : undefined };
  }

  if (strong.length === 0) {
    // "can i book a ride in chennai right now", "I'm visiting Bangalore, can I use zoiko there":
    // a listed city plus a ride or service word, and no other answer fits.
    // "pune mein driver ki job hai kya", "can i drive in hyderabad": where drivers can drive.
    if (findCity(norm) && /\b(drive|driver|drivers|driving)\b/.test(norm) && !/\b(earn|earning|earnings|pay|paid|safe|safety|worried|protected)\b/.test(norm)) {
      const entry = KNOWLEDGE.find((e) => e.id === "drive-where");
      if (entry) return { kind: "answer", entry };
    }
    if (findCity(norm) && /\b(ride|rides|book|use|available|service|live|cover|operate|cab|taxi)\b/.test(norm)) {
      const entry = KNOWLEDGE.find((e) => e.id === "where-we-operate");
      if (entry) return { kind: "answer", entry };
    }
    // "how much is a ride from koramangala to whitefield": a price for a route with place names the
    // library can't know. The fares answer explains how quotes work; it never names a price.
    if (/\b(how much|price|fare|cost|rate|kitna|kitne)\b/.test(norm) && /\bfrom (?![0-9])[a-z]+.*\bto (?![0-9])[a-z]+/.test(norm)) {
      const entry = KNOWLEDGE.find((e) => e.id === "fares-and-quotes");
      if (entry) return { kind: "answer", entry };
    }
    // "how to get a ride from bandra to andheri": how to book, with place names the library can't know.
    if (/\bhow (to|do i|can i|should i) (get|book|take)\b/.test(norm) && /\bfrom (?![0-9])[a-z]+.*\bto (?![0-9])[a-z]+/.test(norm)) {
      const entry = KNOWLEDGE.find((e) => e.id === "how-to-book");
      if (entry) return { kind: "answer", entry };
    }
    if (GREETING.test(norm)) return { kind: "greeting" };
    if (THANKS.test(norm)) return { kind: "thanks" };
    // Only the brand is asked about ("use of the zoikoRides", "zoiko rides?", "what is the use of rykko"):
    // answer with what it is. Any real topic word in the question skips this.
    if (contentTokens(toks).length === 0) {
      const id = /\brykko\b/.test(norm) ? "about-rykko" : /\bzoiko\b/.test(norm) ? "what-is-zoiko" : null;
      const entry = id ? KNOWLEDGE.find((e) => e.id === id) : undefined;
      if (entry) return { kind: "answer", entry };
    }
    // Not known: say so, and offer the nearest topics without claiming they answer it.
    return { kind: "fallback", related: ranked.slice(0, 2).map((r) => r.entry) };
  }

  const [top, second, third] = strong;
  // Two entries cover it about equally well: let the visitor choose instead of guessing.
  if (second && second.score >= top.score * 0.85 && top.score < 6) {
    return { kind: "clarify", entries: [top, second, third].filter(Boolean).map((r) => r.entry) };
  }
  return { kind: "answer", entry: top.entry };
}
