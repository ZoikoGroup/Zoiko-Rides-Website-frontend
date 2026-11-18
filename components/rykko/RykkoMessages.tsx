"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, ShieldAlert, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { COPY } from "@/lib/rykko/copy";
import type { ChatMessage, Chip, RykkoLink } from "@/lib/rykko/types";

/**
 * Message rendering per the Rykko design documents:
 * - Doc 01 WF-01 welcome: "Hello, I'm Rykko." + lead + "What would you like to do?" + four pills.
 * - Doc 02 question & answer: the visitor's question in a light grey-blue box; Rykko's answer
 *   on the left in a card with a bold title, grey body and pill actions inside the card.
 *   Visitor questions are on the right; Rykko's answers are on the left.
 *   Card colour by kind: light blue (answer), amber (can't confirm), pink/red (safety).
 * - Doc 01 §08: sender label and time on every message.
 */

/** The complete "Z" mark from the Zoiko Rides logo, with both blue stripes (public/zoiko-z-mark.png). */
export function ZMark({ size = 28, className = "", eager = false }: { size?: number; className?: string; eager?: boolean }) {
  return (
    <Image
      src="/zoiko-z-mark.png"
      alt=""
      width={size}
      height={size}
      className={className}
      loading={eager ? "eager" : "lazy"}
      // 4 KB PNG: serve it as-is instead of through the image optimizer.
      unoptimized
    />
  );
}

function time(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } catch {
    return "";
  }
}

/** §08: clear sender label + time on every message. */
function SenderLine({ who, ts, align = "left" }: { who: string; ts: number; align?: "left" | "right" }) {
  return (
    <p className={`flex items-center gap-1.5 text-[12px] leading-4 text-(--rk-subtle) ${align === "right" ? "justify-end" : ""}`}>
      <span className="font-semibold text-(--rk-ink)">{who}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={new Date(ts).toISOString()}>{time(ts)}</time>
    </p>
  );
}

// ------------------------------------------------------------------ pills (WF-01 chips, Doc 02 card actions)

const pillBase =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 text-left text-[15px] leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--rk-chip-text) disabled:cursor-not-allowed disabled:opacity-50";
const pill = `${pillBase} border-(--rk-chip-border) bg-(--rk-chip) text-(--rk-chip-text) hover:border-(--rk-chip-text) hover:bg-(--rk-chip-text) hover:text-white`;
// "Main menu": a real outlined button, a little quieter than topic chips so it reads as navigation.
const pillMenu = `${pillBase} font-medium border-(--rk-panel-border) bg-(--rk-field) text-(--rk-ink) hover:border-(--rk-chip-text) hover:bg-(--rk-chip-text) hover:text-white`;
// Doc 02: action pills inside answer cards are bold; the first safety action is tinted pink.
const actionPill = `${pill} font-semibold`;
const sosPill = `${pillBase} font-semibold border-(--rk-sos-border) bg-(--rk-sos-bg) text-(--rk-chip-text) hover:bg-(--rk-chip-text) hover:text-white`;

type ChipRowProps = {
  chips: Chip[];
  disabled: boolean;
  onChoose: (chip: Chip) => void;
  label?: string;
  /** "pairs": two chips per row, like the WF-01 welcome grid. */
  layout?: "wrap" | "pairs";
};

function ChipRow({ chips, disabled, onChoose, label = "Suggested replies", layout = "wrap" }: ChipRowProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={
        layout === "pairs"
          ? "grid grid-cols-1 justify-start gap-3 min-[400px]:grid-cols-[repeat(2,max-content)]"
          : "flex flex-wrap gap-x-3 gap-y-3"
      }
    >
      {chips.map((chip) => (
        <button
          key={`${chip.kind}-${chip.label}`}
          type="button"
          disabled={disabled}
          onClick={() => onChoose(chip)}
          className={chip.kind === "menu" ? pillMenu : pill}
        >
          {chip.kind === "menu" && <LayoutGrid aria-hidden="true" className="size-4 shrink-0" />}
          {chip.label}
        </button>
      ))}
    </div>
  );
}

function LinkPill({ link, sos = false }: { link: RykkoLink; sos?: boolean }) {
  const external = /^https?:\/\//.test(link.href);
  const cls = sos ? sosPill : actionPill;
  const content = (
    <>
      {link.label}
      <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
    </>
  );
  return external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={link.href} className={cls}>
      {content}
    </Link>
  );
}

// ------------------------------------------------------------------ welcome (Doc 01 WF-01)

type WelcomeProps = { message: ChatMessage; active: boolean; disabled: boolean; onChoose: (chip: Chip) => void };

function Welcome({ message, active, disabled, onChoose }: WelcomeProps) {
  return (
    <div className="flex flex-col gap-4 pt-1">
      <div className="flex flex-col gap-2">
        <p className="font-heading text-[22px] font-bold leading-tight text-(--rk-ink)">{COPY.welcomeHeading}</p>
        <p className="text-[15px] leading-6 text-(--rk-ink)">{COPY.welcomeLead}</p>
        <span className="sr-only">{message.text}</span>
      </div>
      {active && message.chips && (
        <div className="flex flex-col gap-3">
          <p className="text-[15px] font-bold text-(--rk-ink)">{COPY.welcomeAsk}</p>
          <ChipRow chips={message.chips} disabled={disabled} onChoose={onChoose} label={COPY.welcomeAsk} layout="pairs" />
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ answer card (Doc 02)

type CardKind = "answer" | "caution" | "safety";

const CARD_STYLE: Record<CardKind, string> = {
  answer: "border-(--rk-a-border) bg-(--rk-a-bg)",
  caution: "border-(--rk-warn-border) bg-(--rk-warn-bg)",
  safety: "border-(--rk-sos-border) bg-(--rk-sos-bg)",
};

/** Small blue label above the title (Doc 02 "Top answer"), naming where the answer came from. */
function cardLabel(m: ChatMessage): string | null {
  if (m.tone === "safety" || m.tone === "fallback") return null;
  if (m.source === "ai") return "AI answer · checked against Zoiko Rides sources";
  if (m.sourceLabel) return m.sourceLabel;
  if (m.entryId) return COPY.topAnswer;
  return null;
}

// ------------------------------------------------------------------ message

type BubbleProps = {
  message: ChatMessage;
  /** True for the newest message: only its buttons are offered. */
  active: boolean;
  disabled: boolean;
  onChoose: (chip: Chip) => void;
  onFeedback: (message: ChatMessage, value: "up" | "down") => void;
};

export function MessageBubble({ message, active, disabled, onChoose, onFeedback }: BubbleProps) {
  // The visitor's question: right-aligned, in Doc 02's light grey-blue question box.
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="flex min-w-0 max-w-[80%] flex-col items-end gap-1">
          <SenderLine who="You" ts={message.createdAt} align="right" />
          <p className="w-fit max-w-full whitespace-pre-line break-words rounded-xl rounded-tr-sm border border-(--rk-q-border) bg-(--rk-q-bg) px-4 py-3 text-[15px] leading-6 text-(--rk-ink)">
            <span className="sr-only">You said: </span>
            {message.text}
          </p>
        </div>
      </div>
    );
  }

  if (message.variant === "welcome") {
    return <Welcome message={message} active={active} disabled={disabled} onChoose={onChoose} />;
  }

  if (message.variant === "menu") {
    if (!active || !message.chips) return null;
    return (
      <div className="flex flex-col gap-3">
        <p className="text-[15px] font-bold text-(--rk-ink)">{COPY.welcomeAsk}</p>
        <ChipRow chips={message.chips} disabled={disabled} onChoose={onChoose} label={COPY.welcomeAsk} />
      </div>
    );
  }

  const isSafety = message.tone === "safety";
  const kind: CardKind = isSafety ? "safety" : message.tone === "fallback" ? "caution" : "answer";
  const label = cardLabel(message);
  const title = message.title ?? (message.tone === "notice" ? "Good to know" : null);

  return (
    <div className="flex items-start gap-2.5">
      <BotAvatar />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
      <SenderLine who={COPY.name} ts={message.createdAt} />

      {/* Rykko's answer sits on the left in a Doc 02 card; title, body and actions all live inside it. */}
      <div
        role={isSafety ? "alert" : undefined}
        className={`mr-[8%] flex flex-col gap-2 rounded-xl border px-4 py-4 sm:px-5 ${CARD_STYLE[kind]}`}
      >
        <span className="sr-only">{COPY.name} said: </span>
        {label && (
          <p className="flex items-center gap-1 text-[12.5px] font-bold text-(--rk-chip-text)">
            {message.source === "ai" && <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />}
            {label}
          </p>
        )}
        {title && (
          <p
            className={`flex items-start gap-1.5 font-bold leading-snug ${
              isSafety ? "text-[18px] text-(--rk-sos-title)" : "text-[17px] text-(--rk-ink)"
            }`}
          >
            {isSafety && <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />}
            {title}
          </p>
        )}
        {isSafety && <p className="text-[15px] font-medium text-(--rk-ink)">{COPY.safetyLead}</p>}
        <p className="whitespace-pre-line break-words text-[14.5px] leading-6 text-(--rk-muted)">{message.text}</p>
        {message.details && message.details.length > 0 && (
          <ul className="mt-0.5 flex flex-col gap-1.5 border-t border-(--rk-a-border) pt-2.5">
            {message.details.map((d) => (
              <li key={d} className="flex gap-2 text-[14px] leading-6 text-(--rk-muted)">
                <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-(--rk-chip-text)" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        )}
        {isSafety && <p className="text-[13.5px] text-(--rk-subtle)">{COPY.safetyBody}</p>}

        {message.links && message.links.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-2.5">
            {message.links.map((link, i) => (
              <LinkPill key={link.href + link.label} link={link} sos={isSafety && i === 0} />
            ))}
          </div>
        )}

        {message.entryId && (
          <div className="mt-1 flex items-center gap-1 border-t border-(--rk-a-border) pt-2 text-[12px] text-(--rk-subtle)">
            {message.feedback ? (
              <span role="status">{COPY.feedbackThanks}</span>
            ) : (
              <>
                <span>{COPY.feedbackPrompt}</span>
                <button
                  type="button"
                  onClick={() => onFeedback(message, "up")}
                  className="ml-1 flex size-8 items-center justify-center rounded-full transition-colors hover:bg-(--rk-bg) hover:text-(--rk-chip-text) focus-visible:outline-2 focus-visible:outline-(--rk-chip-text)"
                >
                  <ThumbsUp aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">{COPY.helpful}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onFeedback(message, "down")}
                  className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-(--rk-bg) hover:text-[#f4581e] focus-visible:outline-2 focus-visible:outline-(--rk-chip-text)"
                >
                  <ThumbsDown aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">{COPY.notHelpful}</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {isSafety && <p className="mr-[8%] text-[12px] leading-4 text-(--rk-subtle)">{COPY.safetyFootnote}</p>}

      {/* Follow-up questions sit under the card, aligned with it. */}
      {active && message.chips && message.chips.length > 0 && (
        <div className="mr-[8%]">
          <ChipRow chips={message.chips} disabled={disabled} onChoose={onChoose} />
        </div>
      )}
      </div>
    </div>
  );
}

/** Rykko's avatar beside every answer: the Zoiko "Z" mark (same as the launcher icon). */
export function BotAvatar() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-(--rk-panel-border) bg-white shadow-sm"
    >
      <ZMark size={24} />
    </span>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5" role="status">
      <BotAvatar />
      <div className="flex flex-col gap-1.5">
        <p className="text-[12px] font-semibold text-(--rk-ink)">{COPY.name}</p>
        <div className="flex w-fit items-center gap-1 rounded-xl border border-(--rk-a-border) bg-(--rk-a-bg) px-4 py-3">
          <span className="sr-only">{COPY.typing}</span>
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              style={{ animationDelay: `${delay}ms` }}
              className="size-2 rounded-full bg-(--rk-subtle) motion-safe:animate-bounce"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
