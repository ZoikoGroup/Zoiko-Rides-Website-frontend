"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ClockFading,
  Download,
  Headset,
  LayoutGrid,
  LifeBuoy,
  Minus,
  Moon,
  MoreHorizontal,
  MessageSquarePlus,
  RefreshCw,
  ShieldAlert,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { COPY } from "@/lib/rykko/copy";
import type { Chip } from "@/lib/rykko/types";
import { MessageBubble, TypingIndicator, ZMark } from "./RykkoMessages";
import { RykkoComposer } from "./RykkoComposer";
import { useRykko } from "./useRykko";

type View = "chat" | "history";

const headerButton =
  "flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white";

const menuItem =
  "flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm text-(--rk-text) hover:bg-(--rk-accent-soft) hover:text-(--rk-accent) disabled:opacity-50";

function timeAgo(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
}

/** Browser online/offline state (Doc 10 WF-UI-18: show an honest fallback, keep the site usable). */
function useOnline(): boolean {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener("online", notify);
      window.addEventListener("offline", notify);
      return () => {
        window.removeEventListener("online", notify);
        window.removeEventListener("offline", notify);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}

/**
 * Rykko — the Zoiko Rides website help assistant (public, anonymous).
 * Layout follows the Doc 01 wireframes (WF-01 welcome, WF-04 safety) and §08 component rules:
 * navy header with the official wordmark and "Rykko · AI assistant", Minimize + Close, four
 * intent chips, plain-text replies with sender and time, pill actions, AI guidance footnote.
 * Desktop: non-modal panel up to 420 px (Doc 01 §04). Mobile: full-width bottom sheet.
 */
export function RykkoWidget() {
  const rykko = useRykko();
  const { isOpen, messages, history, theme, isTyping, close, toggle, send, choose, giveFeedback } = rykko;
  const pathname = usePathname();
  const online = useOnline();

  const [view, setView] = useState<View>("chat");
  const [confirmClear, setConfirmClear] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Focus: into the panel on open, back to the launcher on close (Doc 10 WF-UI-02).
  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      (finePointer ? inputRef.current : headingRef.current)?.focus();
    } else if (!isOpen && wasOpen.current) {
      launcherRef.current?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  // Keep the newest message in view; a fresh chat starts at the top so the welcome is visible.
  useEffect(() => {
    if (!isOpen || view !== "chat") return;
    const log = logRef.current;
    if (!log) return;
    if (messages.length <= 1 && !isTyping) {
      log.scrollTop = 0;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    log.scrollTo({ top: log.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, isTyping, isOpen, view]);

  // Minimize the sheet on mobile after following a link; the conversation is kept.
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (window.matchMedia("(max-width: 639px)").matches) close();
  }, [pathname, close]);

  // Escape closes the menu first, then minimizes the panel. An Escape already handled inside the
  // panel (hiding the input's suggestions) is left alone.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (menuOpen) setMenuOpen(false);
      else close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, menuOpen, close]);

  // Clicking outside the menu closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menuOpen]);

  const last = messages.at(-1);
  const hasConversation = messages.some((m) => m.role === "user");
  // Header label: "AI assistant", or "Safety" while in safety routing (Doc 01 WF-04).
  const inSafety = last?.role === "bot" && last.tone === "safety";
  const subtitle = inSafety ? COPY.subtitleSafety : COPY.subtitle;

  const pick = (chip: Chip) => {
    setMenuOpen(false);
    setView("chat");
    choose(chip);
  };
  const menuAction = (fn: () => void) => () => {
    setMenuOpen(false);
    fn();
  };

  return (
    <div className="rykko print:hidden" data-theme={theme}>
      {/* Launcher: the Zoiko "Z" mark; turns into a minimize button while the panel is open. */}
      <button
        ref={launcherRef}
        type="button"
        onClick={toggle}
        aria-label={isOpen ? COPY.minimizeLabel : COPY.launcherLabel}
        aria-expanded={isOpen}
        aria-controls="rykko-panel"
        className={`group fixed bottom-4 right-4 z-[62] flex size-16 items-center justify-center rounded-2xl shadow-[0_14px_36px_-10px_rgba(24,15,46,0.55)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457ff] motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
          isOpen
            ? "max-sm:hidden bg-[#180f2e] text-white hover:bg-[#2457ff]"
            : "border border-[#180f2e]/10 bg-white hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
        }`}
      >
        {isOpen ? (
          <X aria-hidden="true" className="size-7" strokeWidth={2.5} />
        ) : (
          <>
            <ZMark size={56} eager />
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 size-3.5 rounded-full border-2 border-white bg-[#2457ff]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[calc(100%+0.75rem)] whitespace-nowrap rounded-full bg-[#180f2e] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {COPY.launcherHint}
            </span>
          </>
        )}
      </button>

      {/* Dimmed backdrop on mobile only (the sheet covers most of the screen). */}
      {isOpen && (
        <div aria-hidden="true" onClick={close} className="fixed inset-0 z-[60] bg-[#180f2e]/35 sm:hidden" />
      )}

      <section
        id="rykko-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="rykko-title"
        hidden={!isOpen}
        className="fixed inset-x-0 bottom-0 z-[61] flex h-[90dvh] flex-col overflow-hidden rounded-t-3xl bg-(--rk-bg) text-(--rk-text) shadow-[0_-12px_48px_-12px_rgba(24,15,46,0.35)] motion-safe:animate-[rykko-in_220ms_ease-out] sm:inset-x-auto sm:bottom-26 sm:right-6 sm:h-[min(750px,calc(100dvh-8.5rem))] sm:w-[min(520px,calc(100vw-3rem))] sm:rounded-xl sm:border sm:border-(--rk-panel-border) sm:shadow-[0_24px_64px_-16px_rgba(24,15,46,0.4)]"
      >
        {/* Header (Doc 01 WF-01 / WF-04): official wordmark, "Rykko" + assistant label, close. */}
        <header className="relative flex min-h-[68px] items-center gap-2.5 bg-(--rk-header) px-3 py-2.5 text-white sm:px-4">
          {/* Rule 01: exact supplied Zoiko Rides icon + wordmark (public/logo.png) on a white plate. */}
          <span className="flex h-9 shrink-0 items-center rounded-lg bg-white px-2">
            <Image
              src="/logo.png"
              alt="Zoiko Rides"
              width={798}
              height={136}
              priority
              unoptimized
              className="h-auto w-[66px] sm:w-[72px]"
            />
          </span>
          <h2
            id="rykko-title"
            ref={headingRef}
            tabIndex={-1}
            className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-1 outline-none"
          >
            <span className="font-heading text-[22px] font-bold leading-none tracking-tight">{COPY.title}</span>
            <span className="whitespace-nowrap text-[14px] font-medium leading-none text-(--rk-header-sub)">
              {subtitle}
              {!online && " · offline"}
            </span>
          </h2>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              title={COPY.menuLabel}
              className={headerButton}
            >
              <MoreHorizontal aria-hidden="true" className="size-5" />
              <span className="sr-only">{COPY.menuLabel}</span>
            </button>
            {menuOpen && (
              <div
                role="menu"
                aria-label={COPY.menuLabel}
                className="absolute right-0 top-[calc(100%+0.5rem)] z-10 w-60 overflow-hidden rounded-xl border border-(--rk-border) bg-(--rk-elevated) py-1.5 text-(--rk-text) shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={menuAction(() => {
                    setView("chat");
                    rykko.restart();
                  })}
                  className={menuItem}
                >
                  <MessageSquarePlus aria-hidden="true" className="size-4" /> {COPY.restartLabel}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  disabled={isTyping}
                  onClick={() => pick({ kind: "menu", label: COPY.menuChip })}
                  className={menuItem}
                >
                  <LayoutGrid aria-hidden="true" className="size-4" /> Browse topics
                </button>
                <button type="button" role="menuitem" onClick={menuAction(() => setView("history"))} className={menuItem}>
                  <ClockFading aria-hidden="true" className="size-4" /> {COPY.historyLabel}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  disabled={!hasConversation}
                  onClick={menuAction(rykko.downloadTranscript)}
                  className={menuItem}
                >
                  <Download aria-hidden="true" className="size-4" /> Download transcript
                </button>
                <button type="button" role="menuitem" onClick={menuAction(rykko.toggleTheme)} className={menuItem}>
                  {theme === "dark" ? (
                    <Sun aria-hidden="true" className="size-4" />
                  ) : (
                    <Moon aria-hidden="true" className="size-4" />
                  )}
                  {theme === "dark" ? "Light mode" : "Dark mode"}
                </button>
                <div className="my-1.5 border-t border-(--rk-border)" />
                <Link role="menuitem" href="/help-center" onClick={() => setMenuOpen(false)} className={menuItem}>
                  <LifeBuoy aria-hidden="true" className="size-4" /> Help Center
                </Link>
                <Link role="menuitem" href="/contact" onClick={() => setMenuOpen(false)} className={menuItem}>
                  <Headset aria-hidden="true" className="size-4" /> Contact support
                </Link>
              </div>
            )}
          </div>
          <button type="button" onClick={close} title={COPY.minimizeHint} className={headerButton}>
            <Minus aria-hidden="true" className="size-5" />
            <span className="sr-only">{COPY.minimizeHint}</span>
          </button>
          <button type="button" onClick={rykko.endChat} title={COPY.closeHint} className={headerButton}>
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">{COPY.closeHint}</span>
          </button>
        </header>

        {/* Offline fallback (Doc 10 WF-UI-18): honest status, Safety and Help stay reachable. */}
        {!online && (
          <div role="status" className="border-b border-[#f4b740]/40 bg-[#f4b740]/12 px-4 py-3">
            <p className="text-sm font-semibold text-(--rk-text)">{COPY.offlineTitle}</p>
            <p className="mt-0.5 text-[13px] leading-5 text-(--rk-muted)">{COPY.offlineBody}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1.5 rounded-full border border-(--rk-accent)/30 bg-(--rk-elevated) px-3 py-1.5 text-xs font-semibold text-(--rk-accent)"
              >
                <RefreshCw aria-hidden="true" className="size-3.5" /> {COPY.offlineRetry}
              </button>
              <Link
                href="/help-center"
                className="inline-flex items-center gap-1.5 rounded-full border border-(--rk-accent)/30 bg-(--rk-elevated) px-3 py-1.5 text-xs font-semibold text-(--rk-accent)"
              >
                <LifeBuoy aria-hidden="true" className="size-3.5" /> {COPY.offlineHelp}
              </Link>
            </div>
          </div>
        )}

        {view === "history" ? (
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setConfirmClear(false);
                  setView("chat");
                }}
                className="flex items-center gap-1.5 rounded-lg px-1 py-1 text-sm font-semibold text-(--rk-accent) hover:underline"
              >
                <ArrowLeft aria-hidden="true" className="size-4" /> Back to chat
              </button>
              {history.length > 0 && !confirmClear && (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="flex items-center gap-1.5 rounded-lg px-1 py-1 text-xs text-(--rk-subtle) hover:text-[#d92d4a]"
                >
                  <Trash2 aria-hidden="true" className="size-3.5" /> {COPY.historyClear}
                </button>
              )}
            </div>
            {/* History is kept permanently, so deleting it asks first: it can't be undone. */}
            {confirmClear && history.length > 0 && (
              <div role="alertdialog" aria-label={COPY.historyClearConfirm} className="flex flex-col gap-2.5 rounded-xl border border-(--rk-sos-border) bg-(--rk-sos-bg) px-3.5 py-3">
                <p className="text-sm font-semibold text-(--rk-text)">{COPY.historyClearConfirm}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    autoFocus
                    onClick={() => {
                      rykko.clearHistory();
                      setConfirmClear(false);
                    }}
                    className="rounded-full bg-[#d92d4a] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#b8233d]"
                  >
                    {COPY.historyClearYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="rounded-full border border-(--rk-border) px-4 py-1.5 text-sm font-semibold text-(--rk-text) hover:border-(--rk-accent)"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-(--rk-subtle)">
              {COPY.historyLabel}
            </h3>
            <button
              type="button"
              onClick={() => {
                rykko.restart();
                setView("chat");
              }}
              className="flex min-h-12 items-center gap-2.5 rounded-xl border border-dashed border-(--rk-accent)/50 px-3.5 text-sm font-semibold text-(--rk-accent) hover:bg-(--rk-accent-soft)"
            >
              <MessageSquarePlus aria-hidden="true" className="size-4" /> {COPY.restartLabel}
            </button>
            {history.length === 0 ? (
              <p className="py-6 text-center text-sm text-(--rk-subtle)">{COPY.historyEmpty}</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {history.map((chat) => (
                  <li key={chat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        rykko.resume(chat);
                        setView("chat");
                      }}
                      className="flex w-full flex-col gap-0.5 rounded-xl border border-(--rk-border) bg-(--rk-elevated) px-3.5 py-3 text-left transition-colors hover:border-(--rk-accent)"
                    >
                      <span className="truncate text-sm font-semibold text-(--rk-text)">{chat.title}</span>
                      <span className="text-xs text-(--rk-subtle)">
                        {timeAgo(chat.savedAt)} · {chat.messages.length} messages
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-auto text-center text-[11px] text-(--rk-subtle)">
              {COPY.historyNote}
            </p>
          </div>
        ) : (
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Conversation with Rykko"
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-5"
          >
            {messages.map((m) => (
              <MessageBubble
                key={m.id}
                message={m}
                active={!isTyping && m.id === last?.id}
                disabled={isTyping}
                onChoose={choose}
                onFeedback={giveFeedback}
              />
            ))}
            {isTyping && <TypingIndicator />}
          </div>
        )}

        {/* Composer + AI guidance footer (Doc 01 WF-01 note 4) + always-available safety route */}
        <div className="bg-(--rk-bg) px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-2">
          <RykkoComposer
            ref={inputRef}
            disabled={isTyping}
            onSend={(text) => {
              setView("chat");
              send(text);
            }}
            onPick={(entry) => {
              setView("chat");
              choose({ kind: "entry", id: entry.id, label: entry.question });
            }}
          />
          {/* WF-01 marker 4: AI notice + "not live fare/booking", privacy link, help alternative. */}
          <p className="mt-2.5 text-[12px] leading-4 text-(--rk-subtle)">{COPY.footerNote}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] leading-4">
            <Link href="/privacy-policy" className="text-(--rk-subtle) underline underline-offset-2 hover:text-(--rk-accent)">
              Privacy
            </Link>
            <Link href="/help-center" className="text-(--rk-subtle) underline underline-offset-2 hover:text-(--rk-accent)">
              Help Center
            </Link>
            <button
              type="button"
              onClick={() => pick({ kind: "safety", label: COPY.safetyChip })}
              className="ml-auto inline-flex items-center gap-1 font-semibold text-(--rk-danger) underline-offset-2 hover:underline"
            >
              <ShieldAlert aria-hidden="true" className="size-3.5" />
              {COPY.safetyChip}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
