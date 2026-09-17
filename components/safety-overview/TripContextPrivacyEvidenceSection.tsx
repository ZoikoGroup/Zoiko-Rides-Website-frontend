"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function PurposeLimitationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
      <path d="M8 5.33301V8.66634M8 10.6663H8.00667" stroke="#2457FF" strokeWidth="1.46667" />
    </svg>
  );
}

function LocationSensitiveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8.0013 1.33301L2.66797 3.33301V7.33301C2.66797 10.6663 4.93464 13.133 8.0013 13.9997C11.068 13.133 13.3346 10.6663 13.3346 7.33301V3.33301L8.0013 1.33301Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
    </svg>
  );
}

function CommunicationsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.6667 7.33301H3.33333C2.59695 7.33301 2 7.92996 2 8.66634V12.6663C2 13.4027 2.59695 13.9997 3.33333 13.9997H12.6667C13.403 13.9997 14 13.4027 14 12.6663V8.66634C14 7.92996 13.403 7.33301 12.6667 7.33301Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
      <path
        d="M4.66797 7.33301V4.66634C4.66797 3.78229 5.01916 2.93444 5.64428 2.30932C6.2694 1.6842 7.11725 1.33301 8.0013 1.33301C8.88536 1.33301 9.7332 1.6842 10.3583 2.30932C10.9834 2.93444 11.3346 3.78229 11.3346 4.66634V7.33301"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
    </svg>
  );
}

function EvidencePreservationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
      <path d="M6 8.00033L7.33333 9.33366L10 6.66699" stroke="#2457FF" strokeWidth="1.46667" />
    </svg>
  );
}

function RetentionIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
      <path d="M8 4.66699V8.66699L10.6667 10.0003" stroke="#2457FF" strokeWidth="1.46667" />
    </svg>
  );
}

function AccessAnalyticsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 8.00033L7.33333 9.33366L10 6.66699" stroke="#2457FF" strokeWidth="1.46667" />
      <path
        d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
        stroke="#2457FF"
        strokeWidth="1.46667"
      />
    </svg>
  );
}

interface PrivacyCard {
  icon: () => React.ReactElement;
  title: string;
  description: string;
}

const privacyCards: PrivacyCard[] = [
  {
    icon: PurposeLimitationIcon,
    title: "Purpose limitation",
    description:
      "Safety context is used for incident handling and governed follow-up — never broad marketing or unrelated profiling.",
  },
  {
    icon: LocationSensitiveIcon,
    title: "Location, treated as sensitive",
    description:
      "Precise/last-known location is sensitive personal data — we explain purpose, not access detail.",
  },
  {
    icon: CommunicationsIcon,
    title: "Communications",
    description:
      "Not every communication is recorded — only relevant context or evidence, as approved.",
  },
  {
    icon: EvidencePreservationIcon,
    title: "Evidence preservation",
    description:
      "Incident-relevant snapshots can be protected from routine deletion once an incident or legal hold applies.",
  },
  {
    icon: RetentionIcon,
    title: "Retention",
    description:
      "We never state indefinite retention — retention is source- and policy-controlled.",
  },
  {
    icon: AccessAnalyticsIcon,
    title: "Access & analytics",
    description:
      "Only authorized roles for a stated purpose. Safety page analytics exclude trip, location, issue and free text.",
  },
];

export default function TripContextPrivacyEvidenceSection() {
  return (
    <section className="w-full bg-white pt-[79px] pb-20 lg:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3 px-6 sm:px-10 lg:gap-5 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          Purpose-bound, not surveillance
        </span>
        <h2 className="max-w-[600px] font-['Space_Grotesk'] text-[38px] font-bold leading-[42.56px] tracking-[-0.38px] text-[#12131c] lg:text-[40px]">
          Trip context, privacy &amp; evidence
        </h2>

        <div className="grid w-full grid-cols-1 gap-4 pt-0 sm:grid-cols-2 lg:pt-2 lg:grid-cols-3">
          {privacyCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col items-start gap-1.5 rounded-[14px] border border-[#e4e2db] p-5"
              >
                <div className="mb-1 flex size-8 items-center justify-center rounded-[9px] bg-[#e6f9f6]">
                  <Icon />
                </div>
                <h3 className="font-['Inter'] text-[13.5px] font-bold leading-[21.6px] text-[#12131c]">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[12.5px] leading-5 text-[#4b4e57]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
