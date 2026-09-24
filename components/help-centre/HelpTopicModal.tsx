"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Check, Info, X } from "lucide-react";
import type { HelpTopic } from "./helpTopics";

type HelpTopicModalProps = {
  topic: HelpTopic | null;
  iconSrc?: string;
  // Opens another topic's pop-up; returns false when that topic has no pop-up.
  onSelectRelated: (label: string) => boolean;
  relatedHref: (label: string) => string;
  onClose: () => void;
};

export function HelpTopicModal({
  topic,
  iconSrc,
  onSelectRelated,
  relatedHref,
  onClose,
}: HelpTopicModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (topic && !dialog.open) {
      dialog.showModal();
      // Start focus on the dialog itself so the close button isn't ringed on open;
      // Tab still reaches every control inside.
      dialog.focus();
    }
    if (!topic && dialog.open) dialog.close();
  }, [topic]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="help-topic-title"
      tabIndex={-1}
      className="m-auto outline-none max-h-[min(780px,calc(100dvh-32px))] w-[calc(100%-32px)] max-w-[560px] overflow-y-auto rounded-3xl bg-white p-0 shadow-[0_40px_80px_-20px_rgba(18,19,28,0.35)] backdrop:bg-[#faf9f7]/70 backdrop:backdrop-blur-[1px] open:animate-fade-up"
    >
      {topic && (
        <div className="flex flex-col">
          <div className="flex items-start justify-between px-5 pt-6 sm:px-7">
            <div className="flex items-center gap-3.5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#eef0fd]">
                {iconSrc && <img src={iconSrc} alt="" className="size-5" />}
              </span>
              <span className="rounded-full bg-[#eef0fd] px-3 py-1 font-['Inter'] text-xs font-bold uppercase leading-5 tracking-wide text-[#1d3aa8]">
                {topic.category}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-8 items-center justify-center rounded-full bg-[#f2f2f0] text-[#5c5f6a] outline-none transition-colors hover:bg-[#e8e6e1] hover:text-[#12131c] focus-visible:ring-2 focus-visible:ring-[#2457ff]/50"
            >
              <X className="size-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex flex-col gap-2.5 px-5 pb-7 pt-8 sm:px-7">
            <h2
              id="help-topic-title"
              className="font-['Space_Grotesk'] text-2xl font-bold leading-7 text-[#12131c]"
            >
              {topic.title}
            </h2>
            <p className="pb-2.5 pt-0.5 font-['Inter'] text-sm leading-6 text-[#5c5f6a]">
              {topic.summary}
            </p>

            <hr className="border-[#ece6dc]" />

            <p className="pt-2.5 font-['Inter'] text-xs font-bold uppercase leading-5 tracking-wide text-[#7f828c]">
              What you can do here
            </p>
            <ul className="flex flex-col pb-3">
              {topic.actions.map((action) => (
                <li key={action} className="flex items-start gap-2.5 py-1.5">
                  <Check className="mt-1 size-3.5 shrink-0 text-[#2457ff]" strokeWidth={2} />
                  <span className="font-['Inter'] text-sm leading-6 text-[#5c5f6a]">
                    {action}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-2.5 rounded-xl bg-[#eef0fd] px-3.5 py-3">
              <Info className="mt-0.5 size-3.5 shrink-0 text-[#1d3aa8]" strokeWidth={1.8} />
              <p className="font-['Inter'] text-xs leading-5 text-[#1d3aa8]">{topic.note}</p>
            </div>

            <div className="flex flex-col gap-2.5 py-3">
              <p className="font-['Inter'] text-xs font-bold uppercase leading-5 tracking-wide text-[#7f828c]">
                Related topics
              </p>
              <div className="flex flex-wrap gap-2">
                {topic.related.map((label) => (
                  <Link
                    key={label}
                    href={relatedHref(label)}
                    onClick={(event) => {
                      if (onSelectRelated(label)) event.preventDefault();
                    }}
                    className="rounded-full border border-[#ece6dc] bg-[#f2f2f0] px-3.5 py-2 font-['Inter'] text-xs font-bold text-[#12131c] transition-colors hover:border-[#9db2ff] hover:bg-[#eef0fd]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={topic.href}
              className="flex w-full items-center justify-center rounded-full bg-[#2457ff] px-6 py-3 font-['Inter'] text-sm font-semibold leading-6 text-white transition-all duration-300 hover:bg-[#1c46d6] hover:shadow-lg"
            >
              Learn more
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
