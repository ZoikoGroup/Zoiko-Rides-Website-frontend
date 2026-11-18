/** Shared types for Rykko, the Zoiko Rides website help assistant. */

export type TopicId = "riders" | "drivers" | "safety" | "trip-help" | "business";

export type RykkoLink = {
  label: string;
  /** Internal route (must exist under app/) or an absolute https URL. */
  href: string;
};

export type KnowledgeEntry = {
  /** Stable kebab-case id, e.g. "how-to-book". */
  id: string;
  topic: TopicId;
  /** Canonical question, shown on chips and as the answer heading. */
  question: string;
  /** Short chip label (max ~32 chars). Falls back to `question`. */
  chip?: string;
  /** Plain-text answer, 1–3 short sentences, using only facts the website states. */
  answer: string;
  /**
   * Optional detail points shown under the answer (3–5 short items): steps, conditions, what to
   * have ready. Each must be stated on the entry's linked pages.
   */
  details?: string[];
  /** Lowercase words and phrases a visitor might type. */
  keywords: string[];
  /** Pages that hold the full details. */
  links: RykkoLink[];
  /** Ids of related entries offered as follow-up chips. */
  followUps?: string[];
};

export type Topic = {
  id: TopicId;
  label: string;
  intro: string;
  /** Entry ids shown as chips when the topic is opened, in order. */
  entries: string[];
};

export type Chip =
  | { kind: "topic"; topic: TopicId; label: string }
  | { kind: "entry"; id: string; label: string }
  | { kind: "menu"; label: string }
  | { kind: "safety"; label: string };

export type MessageTone = "default" | "safety" | "fallback" | "notice";

export type ChatMessage = {
  id: string;
  role: "bot" | "user";
  /** "welcome" renders the intro hero + topic grid; "menu" renders just the topic grid. */
  variant?: "welcome" | "menu";
  text: string;
  /** Optional bold heading shown above bot text. */
  title?: string;
  /** Detail points shown as a list under the text. */
  details?: string[];
  tone?: MessageTone;
  links?: RykkoLink[];
  chips?: Chip[];
  /** Entry this answer came from; enables the helpful / not helpful buttons. */
  entryId?: string;
  feedback?: "up" | "down";
  /** Where the text came from: AI (verified against sources), a quoted website page, or Doc 02 guidance. */
  source?: "ai" | "rules" | "page" | "doc";
  /** Label shown under the answer, e.g. the website page it was quoted from. */
  sourceLabel?: string;
  createdAt: number;
};

/** Response from POST /api/rykko/chat. "rules" means: answer locally with the rule-based engine. */
export type AiReply =
  | { mode: "rules" }
  | { mode: "safety" }
  | {
      /** A verbatim passage found in the website or Doc 02 guidance (no generated text). */
      mode: "source";
      kind: "page" | "doc" | "kb";
      sourceId: string;
      title: string;
      text: string;
      link: RykkoLink;
    }
  | {
      mode: "ai";
      answer: string;
      sourceIds: string[];
      followUpIds: string[];
      needsHuman: boolean;
      links: RykkoLink[];
    };

/** A finished conversation kept in this browser's history list (localStorage). */
export type SavedChat = {
  id: string;
  title: string;
  messages: ChatMessage[];
  savedAt: number;
};
