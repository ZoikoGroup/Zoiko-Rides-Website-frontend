/** Builds Rykko's bot messages. Pure functions: no React, no browser APIs. */
import { ACTIVE_CITIES, findCity, listNames } from "./cities";
import { COPY } from "./copy";
import { normalize, resolve } from "./intents";
import { EMERGENCY_GUIDANCE, KNOWLEDGE, TOPICS } from "./knowledge";
import { isSafetyRisk } from "./safety";
import type { AiReply, ChatMessage, Chip, KnowledgeEntry, RykkoLink, TopicId } from "./types";

const ENTRY_BY_ID = new Map(KNOWLEDGE.map((e) => [e.id, e]));

let counter = 0;
export function newId(): string {
  counter += 1;
  return `${Date.now().toString(36)}-${counter}`;
}

type BotDraft = Omit<ChatMessage, "id" | "role" | "createdAt">;

function bot(draft: BotDraft): ChatMessage {
  return { id: newId(), role: "bot", createdAt: Date.now(), ...draft };
}

export function userMessage(text: string): ChatMessage {
  return { id: newId(), role: "user", text, createdAt: Date.now() };
}

const MENU_CHIP: Chip = { kind: "menu", label: COPY.menuChip };

export function entryChip(entry: KnowledgeEntry): Chip {
  return { kind: "entry", id: entry.id, label: entry.chip ?? entry.question };
}

export function topicChips(): Chip[] {
  return TOPICS.map((t) => ({ kind: "topic", topic: t.id, label: t.label }));
}

const SUPPORT_LINKS: RykkoLink[] = [
  { label: "Help Center", href: "/help-center" },
  { label: "Contact us", href: "/contact" },
];

/**
 * Welcome chips in Doc 01 WF-01 order (How rides work · Driver signup · Safety and support ·
 * Service areas), then the site's other audiences and a direct route to support.
 */
export function menuChips(): Chip[] {
  const topic = (id: TopicId): Chip[] => {
    const t = TOPICS.find((x) => x.id === id);
    return t ? [{ kind: "topic", topic: t.id, label: t.label }] : [];
  };
  const entry = (id: string, label: string): Chip[] => (ENTRY_BY_ID.has(id) ? [{ kind: "entry", id, label }] : []);
  return [
    ...topic("riders"),
    ...topic("drivers"),
    ...topic("safety"),
    ...entry("where-we-operate", "Service areas"),
    ...topic("trip-help"),
    ...topic("business"),
    ...entry("contact-support", "Contact support"),
  ];
}

/** Doc 01 WF-01 marker 2: exactly four controlled intent choices on the welcome screen. */
export function welcomeChips(): Chip[] {
  return menuChips().slice(0, 4);
}

export function welcomeMessage(returning = false): ChatMessage {
  return bot({
    variant: returning ? "menu" : "welcome",
    text: returning ? COPY.welcomeBack : COPY.welcome,
    // The welcome shows the four WF-01 chips; "Browse topics" shows every topic.
    chips: returning ? menuChips() : welcomeChips(),
  });
}

export function topicMessage(topicId: TopicId): ChatMessage {
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return welcomeMessage(true);
  const chips = topic.entries
    .map((id) => ENTRY_BY_ID.get(id))
    .filter((e): e is KnowledgeEntry => Boolean(e))
    .map(entryChip);
  return bot({ title: topic.label, text: topic.intro, chips: [...chips, MENU_CHIP] });
}

/** "Is Zoiko in Pune?": lead with that city's status from the Locations page list. */
function cityAnswer(entry: KnowledgeEntry, question?: string): { title: string; text: string } | null {
  if (entry.id !== "where-we-operate" || !question) return null;
  const found = findCity(question);
  if (!found) return null;
  const { city, status } = found;
  return status === "active"
    ? {
        title: `Is Zoiko Rides available in ${city.name}?`,
        text: `Yes. ${city.name} (${city.state}) is listed as an active city on the Locations page. Service is by zone, so check your exact address on the Coverage page; actual availability is confirmed when you enter your trip and get a quote.`,
      }
    : {
        title: `Is Zoiko Rides available in ${city.name}?`,
        text: `Not yet. ${city.name} (${city.state}) is listed as coming soon on the Locations page. Join the waitlist to hear when there's news for your area. Zoiko Rides is active now in ${listNames(ACTIVE_CITIES)}.`,
      };
}

export function answerMessage(entry: KnowledgeEntry, question?: string): ChatMessage {
  const follow = (entry.followUps ?? [])
    .map((id) => ENTRY_BY_ID.get(id))
    .filter((e): e is KnowledgeEntry => Boolean(e))
    .map(entryChip);
  const city = cityAnswer(entry, question);
  return bot({
    title: city?.title ?? entry.question,
    text: city?.text ?? entry.answer,
    details: entry.details,
    links: entry.links,
    chips: [...follow, MENU_CHIP],
    entryId: entry.id,
  });
}

/** Site emergency guidance without its opening "call emergency services" sentence (shown as the card lead). */
function safetyDetail(): string {
  const m = EMERGENCY_GUIDANCE.match(/^If you are in immediate danger[^(]*\(for example ([^)]+)\)\.\s*([\s\S]*)$/);
  return m ? `For example, call ${m[1]}. ${m[2]}`.trim() : EMERGENCY_GUIDANCE;
}

export function safetyMessage(): ChatMessage {
  return bot({
    tone: "safety",
    title: COPY.safetyTitle,
    // The card already says "Contact local emergency services now", so don't repeat that sentence.
    text: safetyDetail(),
    // Doc 02 safety card actions: Open Safety Center · Report incident.
    links: [
      { label: "Open Safety Center", href: "/safety" },
      { label: "Report incident", href: "/report-an-issue" },
      { label: "Rider safety", href: "/rider-safety" },
    ],
    chips: [MENU_CHIP],
  });
}

export function sensitiveNotice(): ChatMessage {
  return bot({ tone: "notice", title: COPY.sensitiveTitle, text: COPY.sensitiveBody });
}

function fallbackMessage(related: KnowledgeEntry[] = []): ChatMessage {
  return bot({
    tone: "fallback",
    title: COPY.fallbackTitle,
    text: related.length ? `${COPY.fallbackBody}\n\n${COPY.fallbackRelated}` : COPY.fallbackBody,
    links: SUPPORT_LINKS,
    chips: related.length ? [...related.map(entryChip), MENU_CHIP] : topicChips(),
  });
}

export function feedbackFollowUp(entryId: string, value: "up" | "down"): ChatMessage | null {
  if (value === "up") return null;
  const entry = ENTRY_BY_ID.get(entryId);
  return bot({
    text: COPY.feedbackSorry,
    links: [...(entry?.links.slice(0, 1) ?? []), ...SUPPORT_LINKS],
    chips: [MENU_CHIP],
  });
}

/** Bot message for a validated AI answer (sources and links already checked server-side). */
export function aiAnswerMessage(reply: Extract<AiReply, { mode: "ai" }>): ChatMessage {
  const follow = reply.followUpIds
    .map((id) => ENTRY_BY_ID.get(id))
    .filter((e): e is KnowledgeEntry => Boolean(e))
    .map(entryChip);
  const links = reply.needsHuman
    ? [...reply.links, { label: "Rider support", href: "/rider-support" }].filter(
        (l, i, all) => all.findIndex((x) => x.href === l.href) === i,
      )
    : reply.links;
  return bot({
    text: reply.answer,
    links,
    chips: [...follow, MENU_CHIP],
    entryId: reply.sourceIds[0],
    source: "ai",
  });
}

/** Bot message for a verbatim passage from the website or Doc 02 guidance. */
export function sourceAnswerMessage(reply: Extract<AiReply, { mode: "source" }>): ChatMessage {
  if (reply.kind === "kb") {
    const entry = ENTRY_BY_ID.get(reply.sourceId);
    if (entry) return answerMessage(entry);
  }
  const fromPage = reply.kind === "page";
  return bot({
    title: reply.title,
    text: reply.text,
    links: fromPage ? [reply.link, ...SUPPORT_LINKS.slice(0, 1)] : [reply.link, SUPPORT_LINKS[1]],
    chips: [MENU_CHIP],
    source: fromPage ? "page" : "doc",
    sourceLabel: fromPage ? `Quoted from the "${reply.link.label}" page` : "General guidance from Zoiko Rides support",
  });
}

/** Suggested questions for the page the visitor is on (Doc 10 "page-specific behaviour"). */
const PAGE_SUGGESTIONS: { match: RegExp; ids: string[] }[] = [
  { match: /^\/(drive|start-driving|driver|vehicle|earnings|zoiko-driver)/, ids: ["become-driver", "driver-requirements", "driver-earnings", "driver-payouts"] },
  { match: /^\/(business|create-business|cost-billing|policies-approvals|scheduled-travel)/, ids: ["business-overview", "business-account", "business-pricing", "business-support"] },
  { match: /^\/(fleet|transport-partners)/, ids: ["fleet-partnership", "fleet-requirements", "business-overview", "contact-support"] },
  { match: /^\/(safety|rider-safety|driver-safety|safety-overview|accessibility)/, ids: ["safety-features", "trip-sharing", "safety-report", "accessibility"] },
  { match: /^\/(airport|where-we-ride\/airports|airports-served)/, ids: ["airport-rides", "airport-pickup", "scheduled-rides", "fares-and-quotes"] },
  { match: /^\/(lost-item|report-an-issue|help|rider-support|contact)/, ids: ["lost-item", "report-issue", "refunds", "contact-support"] },
  { match: /^\/(payments|rides-fare-quote-guide|compare-ride-options|ride-options)/, ids: ["fares-and-quotes", "payment-methods", "ride-options", "refunds"] },
  { match: /^\/(where-we-ride|locations)/, ids: ["where-we-operate", "waitlist", "how-to-book", "download-app"] },
];
const DEFAULT_SUGGESTIONS = ["how-to-book", "fares-and-quotes", "lost-item", "become-driver"];

export function suggestionsFor(pathname: string): Chip[] {
  const ids = PAGE_SUGGESTIONS.find((p) => p.match.test(pathname))?.ids ?? DEFAULT_SUGGESTIONS;
  return ids
    .map((id) => ENTRY_BY_ID.get(id))
    .filter((e): e is KnowledgeEntry => Boolean(e))
    .map((e) => ({ kind: "entry", id: e.id, label: e.question }));
}

/** Replies for a chip the visitor tapped. */
export function replyToChip(chip: Chip): ChatMessage[] {
  switch (chip.kind) {
    case "topic":
      return [topicMessage(chip.topic)];
    case "entry": {
      const entry = ENTRY_BY_ID.get(chip.id);
      return [entry ? answerMessage(entry) : fallbackMessage()];
    }
    case "safety":
      return [safetyMessage()];
    case "menu":
      return [welcomeMessage(true)];
  }
}

/** Replies for free text. Safety is checked first and never depends on matching. */
export function replyToText(text: string): ChatMessage[] {
  if (isSafetyRisk(text)) return [safetyMessage()];

  const r = resolve(text);
  switch (r.kind) {
    case "answer": {
      // "I lost my phone and I want a refund": answer both parts when each has its own answer,
      // and say which part (if any) has no confirmed answer.
      const { answers, missed } = analyseParts(text);
      const missedNote = missed.length > 0 ? [missedPartsMessage(missed)] : [];
      if (answers.length > 1 && answers.some((e) => e.id === r.entry.id))
        return [...answers.map((e) => answerMessage(e, text)), ...missedNote];
      return [answerMessage(r.entry, text), ...missedNote];
    }
    case "clarify":
      return [bot({ text: COPY.clarify, chips: [...r.entries.map(entryChip), MENU_CHIP] })];
    case "greeting":
      return [bot({ text: COPY.greetingReply, chips: topicChips() })];
    case "thanks":
      return [bot({ text: COPY.thanksReply, chips: [MENU_CHIP] })];
    case "menu":
      return [welcomeMessage(true)];
    case "account": {
      // Answer the general question, then explain that personal details need the app or support.
      const notice = bot({
        tone: "notice",
        text: COPY.accountNotice,
        links: [
          { label: "Rider support", href: "/rider-support" },
          { label: "Report an issue", href: "/report-an-issue" },
        ],
        chips: [MENU_CHIP],
      });
      if (!r.entry) return [notice];
      const answer = answerMessage(r.entry, text);
      return [answer, { ...notice, chips: answer.chips }];
    }
    case "fallback": {
      // Multi-part question ("can I schedule an airport ride and pay by card?"): answer each part
      // that has a confirmed answer, instead of giving up on the whole question.
      const { answers, missed } = analyseParts(text);
      if (answers.length > 0)
        return [...answers.map((e) => answerMessage(e, text)), ...(missed.length > 0 ? [missedPartsMessage(missed)] : [])];
      return [fallbackMessage(r.related)];
    }
  }
}

const MAX_PARTS = 3;

/** A part that is a real question of its own, not filler like "what should I do". */
const QUESTION_CUE = /^(will|would|can|could|do|does|did|is|are|am|was|should|how|what|when|where|why|who|which|any|have|has)\b/;
const FILLER = /^(what (should|do|can) i do( now)?|what now|what next|please help|help me|thanks?|thank you|ok(ay)?)$/;

function entryFor(r: ReturnType<typeof resolve>): KnowledgeEntry | undefined {
  // A part that fits two answers equally ("schedule a ride to the airport") takes the best one.
  if (r.kind === "answer" || r.kind === "account") return r.entry;
  if (r.kind === "clarify") return r.entries[0];
  return undefined;
}

/**
 * Splits a question on "and" / "also" / "?" / ";" / "," and answers each part. A part that has no
 * answer on its own ("…and will I be charged?") is tried again in the context of the parts already
 * answered ("will I be charged" + "Lost item" → the lost-item fee answer). Parts that still have no
 * confirmed answer are returned as `missed`, so the reply can say so instead of silently dropping them.
 */
const REFERS_BACK = /^(and |so )?(how long|how much|how soon|when|what|is|does|do|will|can|would|should)\b.*\b(it|that|this|those|them)\b/;

export function analyseParts(text: string): { answers: KnowledgeEntry[]; missed: string[] } {
  const parts = text
    .split(/\?|;|,|\band also\b|\balso\b|\band\b|\bplus\b|\bbut\b|\bso\b/i)
    // "…and need a receipt too": a trailing "too" / "as well" adds nothing but stopped the part matching.
    .map((p) => p.trim().replace(/[\s.!]+(too|as well|also|pls|please)[\s.!]*$/i, ""))
    .filter((p) => p.split(/\s+/).length >= 2);
  if (parts.length < 2) return { answers: [], missed: [] };
  const answers: KnowledgeEntry[] = [];
  const missed: string[] = [];
  for (const p of parts) {
    // "…, how long does it take", "is that a problem": a short part that only points back at the
    // previous part is answered in that context, never as a question of its own.
    const refersBack = REFERS_BACK.test(normalize(p)) && p.split(/\s+/).length <= 7;
    let entry = refersBack ? undefined : entryFor(resolve(p));
    if (!entry) {
      for (const prior of [...answers].reverse()) {
        const inContext = entryFor(resolve(`${p} ${prior.chip ?? prior.question}`));
        if (inContext && !answers.some((e) => e.id === inContext.id)) {
          entry = inContext;
          break;
        }
      }
    }
    if (entry) {
      if (!answers.some((e) => e.id === entry.id)) answers.push(entry);
      continue;
    }
    const norm = normalize(p);
    if (QUESTION_CUE.test(norm) && !FILLER.test(norm) && norm.split(" ").length >= 3) missed.push(p);
  }
  // Only meaningful when at least one part was answered; otherwise the whole question is a fallback.
  return { answers: answers.slice(0, MAX_PARTS), missed: answers.length > 0 ? missed.slice(0, 2) : [] };
}

/** Confirmed answers for the parts of a multi-part question (max 3, unique). */
export function multiPartAnswers(text: string): KnowledgeEntry[] {
  return analyseParts(text).answers;
}

/** Says which part of a multi-part question has no confirmed answer, instead of dropping it. */
export function missedPartsMessage(parts: string[]): ChatMessage {
  const quoted = parts.map((p) => `"${p.length > 80 ? `${p.slice(0, 77)}…` : p}"`).join(" and ");
  return bot({
    tone: "fallback",
    text: `I couldn't find a confirmed answer to ${quoted}, so I won't guess. Zoiko Rides support can help with that part.`,
    links: SUPPORT_LINKS,
    chips: [MENU_CHIP],
  });
}
