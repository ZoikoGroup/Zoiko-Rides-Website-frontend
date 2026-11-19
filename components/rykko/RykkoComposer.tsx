"use client";

import { forwardRef, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Mic, Search, Square, Trash2 } from "lucide-react";
import { COPY, MAX_MESSAGE_LENGTH } from "@/lib/rykko/copy";
import { suggestQuestions } from "@/lib/rykko/suggest";
import { track } from "@/lib/rykko/telemetry";
import type { KnowledgeEntry } from "@/lib/rykko/types";

type Props = {
  disabled: boolean;
  onSend: (text: string) => void;
  /** A type-ahead suggestion was picked: answer that approved question. */
  onPick?: (entry: KnowledgeEntry) => void;
};

// Minimal typing for the Web Speech API (not in TypeScript's DOM lib).
type SpeechResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: SpeechResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;

function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const RykkoComposer = forwardRef<HTMLTextAreaElement, Props>(function RykkoComposer(
  { disabled, onSend, onPick },
  ref,
) {
  const [value, setValue] = useState("");
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognition = useRef<Recognition | null>(null);
  const remaining = MAX_MESSAGE_LENGTH - value.length;
  const canSend = value.trim().length > 0 && !disabled;
  // Highlighted suggestion for keyboard use (-1 = none), and Escape hiding the list until the text changes.
  const [active, setActive] = useState(-1);
  const [hidden, setHidden] = useState(false);
  // Hidden while listening to voice input: the transcript is still changing.
  const suggestions = useMemo(
    () => (onPick && !listening && !disabled && !hidden ? suggestQuestions(value) : []),
    [value, listening, disabled, onPick, hidden],
  );
  const activeEntry = active >= 0 ? suggestions[active] : undefined;

  const change = (next: string) => {
    setValue(next);
    setActive(-1);
    setHidden(false);
  };

  const pick = (entry: KnowledgeEntry) => {
    if (!onPick) return;
    onPick(entry);
    change("");
  };

  useEffect(() => {
    // Feature detection needs the browser, so it runs after mount.
    setVoiceSupported(getRecognition() !== null);
    return () => recognition.current?.stop();
  }, []);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!canSend) return;
    recognition.current?.stop();
    onSend(value);
    change("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Suggestions (combobox pattern): arrows move the highlight, Enter picks it, Escape hides the list.
    if (suggestions.length > 0) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        // Cycle through "no highlight" (-1), then each suggestion, then back to "no highlight".
        const states = suggestions.length + 1;
        const step = e.key === "ArrowDown" ? 1 : -1;
        setActive((i) => ((i + 1 + step + states) % states) - 1);
        return;
      }
      if (e.key === "Escape" && (active >= 0 || !hidden)) {
        e.preventDefault(); // the panel sees this and doesn't also minimize
        setActive(-1);
        setHidden(true);
        return;
      }
      if (e.key === "Enter" && !e.shiftKey && activeEntry) {
        e.preventDefault();
        pick(activeEntry);
        return;
      }
    }
    // Enter sends; Shift+Enter adds a line. Ignore Enter while an IME is composing.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  const toggleVoice = () => {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      // The visitor reviews the transcript before sending; nothing is sent automatically.
      const text = Array.from(e.results, (r) => r[0]?.transcript ?? "").join("");
      change(text.slice(0, MAX_MESSAGE_LENGTH));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognition.current = rec;
    setListening(true);
    track({ name: "voice_start" });
    rec.start();
  };

  const inner =
    "flex size-9 items-center justify-center rounded-lg text-(--rk-subtle) transition-colors hover:bg-(--rk-surface) hover:text-(--rk-text) focus-visible:outline-2 focus-visible:outline-(--rk-accent) disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    // Doc 01 WF-01: one rounded field, send arrow inside it.
    <form onSubmit={submit}>
      {suggestions.length > 0 && (
        <div className="mb-2 flex flex-col gap-1">
          <p id="rykko-suggest-label" className="px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-(--rk-subtle)">
            {COPY.suggestionsLabel}
          </p>
          {/* Focus stays in the text box; the highlighted option is announced via aria-activedescendant. */}
          <ul id="rykko-suggestions" role="listbox" aria-labelledby="rykko-suggest-label" className="flex flex-col gap-1">
            {suggestions.map((entry, i) => (
              <li
                key={entry.id}
                id={`rykko-suggestion-${entry.id}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()} // keep focus in the text box
                onClick={() => pick(entry)}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-(--rk-chip) hover:text-(--rk-chip-text) ${
                  i === active ? "bg-(--rk-chip) text-(--rk-chip-text)" : "text-(--rk-ink)"
                }`}
              >
                <Search aria-hidden="true" className="size-3.5 shrink-0 text-(--rk-subtle)" />
                <span className="truncate">{entry.question}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <label htmlFor="rykko-input" className="sr-only">
        {COPY.composerLabel}
      </label>
      <div
        className={`relative flex items-end gap-1 rounded-xl border bg-(--rk-field) py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-(--rk-chip-text) focus-within:ring-4 focus-within:ring-(--rk-chip-text)/15 ${
          listening ? "border-[#f4581e]" : "border-(--rk-panel-border)"
        }`}
      >
        <textarea
          ref={ref}
          id="rykko-input"
          rows={1}
          value={value}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(e) => change(e.target.value)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={suggestions.length > 0}
          aria-controls="rykko-suggestions"
          aria-activedescendant={activeEntry ? `rykko-suggestion-${activeEntry.id}` : undefined}
          placeholder={listening ? "Listening…" : COPY.composerPlaceholder}
          autoComplete="off"
          aria-describedby={remaining <= 50 ? "rykko-count" : undefined}
          className="field-sizing-content block max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2.5 text-[15px] leading-5 text-(--rk-ink) placeholder:text-(--rk-subtle) focus:outline-none"
        />
        <div className="flex shrink-0 items-center gap-0.5">
          {voiceSupported && (
            <button
              type="button"
              onClick={toggleVoice}
              aria-pressed={listening}
              title={listening ? "Stop voice input" : "Speak your question"}
              className={`${inner} ${listening ? "text-[#f4581e] motion-safe:animate-pulse" : ""}`}
            >
              {listening ? (
                <Square aria-hidden="true" className="size-3.5 fill-current" />
              ) : (
                <Mic aria-hidden="true" className="size-4" />
              )}
              <span className="sr-only">{listening ? "Stop voice input" : "Speak your question"}</span>
            </button>
          )}
          {value.length > 0 && (
            <button type="button" onClick={() => change("")} title={COPY.clearInput} className={inner}>
              <Trash2 aria-hidden="true" className="size-4" />
              <span className="sr-only">{COPY.clearInput}</span>
            </button>
          )}
          <button
            type="submit"
            disabled={!canSend}
            className="ml-1 flex h-10 w-[68px] items-center justify-center rounded-xl bg-[#2457ff] text-white transition-colors hover:bg-[#0a1a33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--rk-chip-text) disabled:cursor-not-allowed disabled:bg-[#2457ff]/45"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
            <span className="sr-only">{COPY.sendLabel}</span>
          </button>
        </div>
        {remaining <= 50 && (
          <span
            id="rykko-count"
            aria-live="polite"
            className={`pointer-events-none absolute -top-5 right-2 text-[11px] ${
              remaining <= 10 ? "text-[#f4581e]" : "text-(--rk-subtle)"
            }`}
          >
            {remaining} characters left
          </span>
        )}
      </div>
    </form>
  );
});
