"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function KeyboardAccessIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="3" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
    </svg>
  );
}

function SemanticStructureIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="3" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}

function ZoomReflowIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3h8M8 21h8M8 3c2 4 2 14 0 18M16 3c-2 4-2 14 0 18" />
    </svg>
  );
}

function ContrastFocusIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3.5" />
      <line x1="12" y1="2" x2="12" y2="5.5" />
      <line x1="12" y1="18.5" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5.5" y2="12" />
      <line x1="18.5" y1="12" x2="22" y2="12" />
    </svg>
  );
}

function TextAlternativesIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
    </svg>
  );
}

function FormsErrorsIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  );
}

function MediaMotionIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

function StatusAnnouncementsIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <polyline points="8 11 12 15 16 11" />
      <line x1="4" y1="20" x2="20" y2="20" />
    </svg>
  );
}

const DESIGN_CARDS = [
  {
    Icon: KeyboardAccessIcon,
    title: "Keyboard access",
    description:
      "Every interactive element is designed to be reachable and operable without a mouse.",
  },
  {
    Icon: SemanticStructureIcon,
    title: "Semantic structure",
    description:
      "Headings, landmarks, and labels are built to be understood by assistive technology.",
  },
  {
    Icon: ZoomReflowIcon,
    title: "Zoom & reflow",
    description:
      "Designed to remain usable at 200% zoom and on narrow, 320px-wide screens.",
  },
  {
    Icon: ContrastFocusIcon,
    title: "Contrast & focus",
    description:
      "Text, controls, and status states are designed to meet contrast targets with a visible focus outline.",
  },
  {
    Icon: TextAlternativesIcon,
    title: "Text alternatives",
    description:
      "Meaningful images and icons are designed to carry a text description for screen readers.",
  },
  {
    Icon: FormsErrorsIcon,
    title: "Forms & errors",
    description:
      "Labels, instructions, and error messages are designed to be announced clearly, not conveyed by color alone.",
  },
  {
    Icon: MediaMotionIcon,
    title: "Media & motion",
    description:
      "Motion is kept minimal by design, with captions intended for any published video content.",
  },
  {
    Icon: StatusAnnouncementsIcon,
    title: "Status announcements",
    description:
      "Loading, success, and error states are designed to be announced to assistive technology, not shown visually only.",
  },
];

export function AccessibilityStatementDigitalDesignSection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col items-start gap-8">
          <ScrollReveal>
            <div className="w-full max-w-[842px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Digital accessibility
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                What we design for across the app and site
              </h2>
              <p className="text-sm sm:text-base font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                These are our current design requirements — see Evidence &amp; conformance below for what&apos;s actually been independently verified.
              </p>
            </div>
          </ScrollReveal>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DESIGN_CARDS.map((card, idx) => {
              const IconComponent = card.Icon;
              return (
                <ScrollReveal
                  key={card.title}
                  delay={idx * 0.04}
                  className="p-6 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white flex flex-col justify-start items-start gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="size-9 bg-indigo-50/70 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                    <IconComponent className="size-4 text-blue-600" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-5">
                      {card.title}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-[13px] font-normal font-['Inter'] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
