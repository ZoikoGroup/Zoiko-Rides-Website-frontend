"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  aiAnswerMessage,
  feedbackFollowUp,
  newId,
  replyToChip,
  replyToText,
  safetyMessage,
  sensitiveNotice,
  sourceAnswerMessage,
  userMessage,
  welcomeMessage,
} from "@/lib/rykko/conversation";
import { COPY, MAX_MESSAGE_LENGTH } from "@/lib/rykko/copy";
import { isSafetyRisk, redactSensitive } from "@/lib/rykko/safety";
import { track } from "@/lib/rykko/telemetry";
import type { AiReply, ChatMessage, Chip, SavedChat } from "@/lib/rykko/types";

// The current chat and past chats are kept in this browser (localStorage), so they survive closing
// the tab or browser until the visitor clears them. Nothing is stored on the server. Messages are
// redacted before they are saved, so passwords, codes and card numbers never reach storage.
const CHAT_KEY = "rykko:chat:v1";
const HISTORY_KEY = "rykko:history:v1";
const THEME_KEY = "rykko:theme";
const MAX_STORED = 60;
const MAX_HISTORY = 50;
const AI_ENDPOINT = "/api/rykko/chat";
const AI_TIMEOUT_MS = 25_000;

export type RykkoTheme = "light" | "dark";

function read<T>(storage: "session" | "local", key: string): T | null {
  try {
    const store = storage === "session" ? window.sessionStorage : window.localStorage;
    const raw = store.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(storage: "session" | "local", key: string, value: unknown) {
  try {
    const store = storage === "session" ? window.sessionStorage : window.localStorage;
    if (value === null) store.removeItem(key);
    else store.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode, quota): the chat still works */
  }
}

/** Saves the history list; if the browser's storage is full, keeps the newest chats that fit. */
function writeHistory(history: SavedChat[]) {
  let list = history;
  for (;;) {
    try {
      if (list.length === 0) window.localStorage.removeItem(HISTORY_KEY);
      else window.localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
      return;
    } catch {
      if (list.length <= 1) return;
      list = list.slice(0, Math.floor(list.length / 2));
    }
  }
}

/** Reads from localStorage, moving over anything an older version kept in sessionStorage. */
function readKept<T>(key: string): T | null {
  const kept = read<T>("local", key);
  if (kept !== null) return kept;
  const old = read<T>("session", key);
  if (old !== null) {
    write("local", key, old);
    write("session", key, null);
  }
  return old;
}

function minDelay(): number {
  if (typeof window === "undefined") return 0;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 550;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** A conversation worth keeping has at least one thing the visitor said. */
function toSaved(messages: ChatMessage[]): SavedChat | null {
  const firstUser = messages.find((m) => m.role === "user");
  if (!firstUser) return null;
  return {
    id: newId(),
    title: firstUser.text.length > 60 ? `${firstUser.text.slice(0, 57)}…` : firstUser.text,
    messages: messages.slice(-MAX_STORED),
    savedAt: Date.now(),
  };
}

/** Recent turns sent to the AI layer so it can resolve "it" / "that". Already redacted. */
function historyForAi(messages: ChatMessage[]) {
  return messages
    .filter((m) => !m.variant && m.text)
    .slice(-6)
    .map((m) => ({
      role: m.role === "user" ? ("user" as const) : ("assistant" as const),
      text: (m.title ? `${m.title}\n${m.text}` : m.text).slice(0, 800),
    }));
}

/** Asks the server pipeline; null when it is unreachable or slow (the browser then answers locally). */
async function askServer(text: string, prior: ChatMessage[]): Promise<AiReply | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
  try {
    const res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, history: historyForAi(prior) }),
      signal: controller.signal,
    });
    if (!res.ok) {
      track({ name: "ai_error" });
      return null;
    }
    return (await res.json()) as AiReply;
  } catch {
    track({ name: "ai_error" });
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function trackReplies(replies: ChatMessage[], via: "chip" | "rules" | "ai") {
  for (const r of replies) {
    if (r.tone === "safety") track({ name: "safety", via: "keyword" });
    else if (r.tone === "fallback") track({ name: "fallback", via: "rules" });
    else if (r.tone === "notice" && !r.title) track({ name: "account_notice" });
    else if (r.entryId) track({ name: "answer", entryId: r.entryId, via: r.source === "ai" ? "ai" : via });
    else if (r.text === COPY.clarify) track({ name: "clarify", via: "rules" });
  }
}

export function useRykko() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [history, setHistory] = useState<SavedChat[]>([]);
  const [theme, setTheme] = useState<RykkoTheme>("light");
  const [isTyping, setIsTyping] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(false);
  const hydrated = useRef(false);
  const aiChecked = useRef(false);
  // Bumped on restart/resume so a late reply never lands in the wrong conversation.
  const turn = useRef(0);

  // Restore the saved conversation, history and theme once, after hydration.
  useEffect(() => {
    const saved = readKept<ChatMessage[]>(CHAT_KEY);
    const past = readKept<SavedChat[]>(HISTORY_KEY);
    const storedTheme = read<RykkoTheme>("local", THEME_KEY);
    /* eslint-disable react-hooks/set-state-in-effect -- one-time restore from browser storage */
    if (Array.isArray(saved) && saved.length > 0) setMessages(saved);
    if (Array.isArray(past)) setHistory(past);
    if (storedTheme === "dark" || storedTheme === "light") setTheme(storedTheme);
    /* eslint-enable react-hooks/set-state-in-effect */
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (hydrated.current && messages.length > 0) write("local", CHAT_KEY, messages.slice(-MAX_STORED));
  }, [messages]);

  useEffect(() => {
    if (hydrated.current) writeHistory(history);
  }, [history]);

  // Another tab saved or cleared history: show the same list here.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== HISTORY_KEY) return;
      try {
        const next = e.newValue ? (JSON.parse(e.newValue) as SavedChat[]) : [];
        if (Array.isArray(next)) setHistory(next);
      } catch {
        /* ignore malformed values */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /** Shows the typing indicator for at least a short beat, then appends the replies. */
  const respond = useCallback(async (produce: () => ChatMessage[] | Promise<ChatMessage[]>) => {
    const myTurn = ++turn.current;
    setIsTyping(true);
    const started = Date.now();
    let replies: ChatMessage[];
    try {
      replies = await produce();
    } catch {
      replies = [];
    }
    const remaining = minDelay() - (Date.now() - started);
    if (remaining > 0) await wait(remaining);
    if (myTurn !== turn.current) return;
    setIsTyping(false);
    if (replies.length) setMessages((prev) => [...prev, ...replies]);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    setMessages((prev) => (prev.length === 0 ? [welcomeMessage()] : prev));
    track({ name: "open" });
    if (!aiChecked.current) {
      aiChecked.current = true;
      fetch(AI_ENDPOINT, { method: "GET" })
        .then((r) => (r.ok ? r.json() : { ai: false }))
        .then((d: { ai?: boolean }) => setAiAvailable(Boolean(d.ai)))
        .catch(() => setAiAvailable(false));
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    track({ name: "close" });
  }, []);

  const toggle = useCallback(() => (isOpen ? close() : open()), [isOpen, open, close]);

  const send = useCallback(
    (raw: string) => {
      const trimmed = raw.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!trimmed || isTyping) return;
      // Redact first: secrets never reach state, storage, logic or the server.
      const { text, redacted } = redactSensitive(trimmed);
      const prior = messages;
      setMessages((prev) => [...prev, userMessage(text)]);
      const notice = redacted ? [sensitiveNotice()] : [];

      // Safety never waits for, or depends on, the AI layer.
      if (isSafetyRisk(text)) {
        void respond(() => {
          const replies = [...notice, safetyMessage()];
          trackReplies(replies, "rules");
          return replies;
        });
        return;
      }

      void respond(async () => {
        // The server runs the full pipeline (AI if enabled, then approved answers, then a
        // verbatim website/guidance quote). If it can't be reached, answer locally.
        const reply = await askServer(text, prior);
        if (reply?.mode === "ai") {
          const replies = [...notice, aiAnswerMessage(reply)];
          trackReplies(replies, "ai");
          return replies;
        }
        if (reply?.mode === "source") {
          track({ name: "answer", entryId: reply.sourceId, via: reply.kind === "page" ? "page" : "doc" });
          return [...notice, sourceAnswerMessage(reply)];
        }
        if (reply?.mode === "safety") {
          track({ name: "safety", via: "server" });
          return [...notice, safetyMessage()];
        }
        // Approved answer library: the default, and the fallback for every server failure.
        const replies = [...notice, ...replyToText(text)];
        trackReplies(replies, "rules");
        return replies;
      });
    },
    [isTyping, messages, respond],
  );

  const choose = useCallback(
    (chip: Chip) => {
      if (isTyping) return;
      setMessages((prev) => [...prev, userMessage(chip.label)]);
      if (chip.kind === "topic") track({ name: "topic", topic: chip.topic });
      if (chip.kind === "safety") track({ name: "safety", via: "button" });
      void respond(() => {
        const replies = replyToChip(chip);
        if (chip.kind === "entry") trackReplies(replies, "chip");
        return replies;
      });
    },
    [isTyping, respond],
  );

  const giveFeedback = useCallback(
    (message: ChatMessage, value: "up" | "down") => {
      if (message.feedback || !message.entryId) return;
      setMessages((prev) => prev.map((m) => (m.id === message.id ? { ...m, feedback: value } : m)));
      track({ name: "feedback", entryId: message.entryId, value });
      const follow = feedbackFollowUp(message.entryId, value);
      if (follow) void respond(() => [follow]);
    },
    [respond],
  );

  /** Archives the current chat (if the visitor said anything) and starts fresh. */
  const restart = useCallback(() => {
    turn.current += 1;
    setIsTyping(false);
    const saved = toSaved(messages);
    if (saved) setHistory((prev) => [saved, ...prev].slice(0, MAX_HISTORY));
    setMessages([welcomeMessage()]);
    track({ name: "restart" });
  }, [messages]);

  /** Re-opens an archived chat; the current one is archived in its place. */
  const resume = useCallback(
    (chat: SavedChat) => {
      turn.current += 1;
      setIsTyping(false);
      const current = toSaved(messages);
      setHistory((prev) => {
        const rest = prev.filter((c) => c.id !== chat.id);
        return (current ? [current, ...rest] : rest).slice(0, MAX_HISTORY);
      });
      setMessages(chat.messages);
    },
    [messages],
  );

  const clearHistory = useCallback(() => setHistory([]), []);

  /** Close (Doc 10): ends this chat (kept in history) and hides the panel. Minimize keeps it. */
  const endChat = useCallback(() => {
    restart();
    setIsOpen(false);
    track({ name: "close" });
  }, [restart]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: RykkoTheme = prev === "dark" ? "light" : "dark";
      write("local", THEME_KEY, next);
      return next;
    });
  }, []);

  /** Saves the conversation as a plain-text file (already redacted). */
  const downloadTranscript = useCallback(() => {
    const lines = [
      "Zoiko Rides — Rykko chat transcript",
      `Saved ${new Date().toLocaleString()}`,
      "Rykko is an automated assistant. Answers may need verification.",
      "",
    ];
    for (const m of messages) {
      if (m.variant) continue;
      const who = m.role === "user" ? "You" : "Rykko";
      const body = m.title ? `${m.title}\n${m.text}` : m.text;
      lines.push(`${who}: ${body}`);
      // Same detail points and source note the visitor saw in the chat.
      for (const d of m.details ?? []) lines.push(`  • ${d}`);
      if (m.source === "ai") lines.push("  (AI answer, checked against Zoiko Rides sources)");
      else if (m.sourceLabel) lines.push(`  (${m.sourceLabel})`);
      for (const l of m.links ?? []) {
        lines.push(`  ↗ ${l.label}: ${/^https?:/.test(l.href) ? l.href : window.location.origin + l.href}`);
      }
      lines.push("");
    }
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `rykko-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    track({ name: "transcript_download" });
  }, [messages]);

  return {
    isOpen,
    messages,
    history,
    theme,
    isTyping,
    aiAvailable,
    open,
    close,
    toggle,
    send,
    choose,
    giveFeedback,
    restart,
    resume,
    clearHistory,
    endChat,
    toggleTheme,
    downloadTranscript,
  };
}
