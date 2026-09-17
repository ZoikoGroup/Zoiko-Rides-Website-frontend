"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 1.5L3 3.75V8.25C3 12 5.55 14.775 9 15.75C12.45 14.775 15 12 15 8.25V3.75L9 1.5Z" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function AlertTriangleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 6.75V9.75M9 12.75H9.0075" stroke="#2457FF" strokeWidth="1.65" />
      <path
        d="M7.72451 2.92565L1.34951 13.5006C1.21883 13.7269 1.14952 13.9834 1.14845 14.2447C1.14738 14.506 1.21458 14.763 1.3434 14.9904C1.47223 15.2177 1.6582 15.4074 1.8829 15.5408C2.10761 15.6741 2.36325 15.7465 2.62451 15.7506H15.3745C15.6358 15.7465 15.8914 15.6741 16.1161 15.5408C16.3408 15.4074 16.5268 15.2177 16.6556 14.9904C16.7844 14.763 16.8516 14.506 16.8506 14.2447C16.8495 13.9834 16.7802 13.7269 16.6495 13.5006L10.2745 2.92565C10.14 2.70858 9.95227 2.52945 9.72915 2.40524C9.50602 2.28102 9.25488 2.21582 8.99951 2.21582C8.74414 2.21582 8.493 2.28102 8.26987 2.40524C8.04675 2.52945 7.85903 2.70858 7.72451 2.92565Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function AccessibilityPlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 15.75C12.7279 15.75 15.75 12.7279 15.75 9C15.75 5.27208 12.7279 2.25 9 2.25C5.27208 2.25 2.25 5.27208 2.25 9C2.25 12.7279 5.27208 15.75 9 15.75Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path d="M9 5.25V12.75M6 9H12" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function CommunityCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.41797 9.26367L7.91797 10.7637L10.918 7.76367" stroke="#2457FF" strokeWidth="1.65" />
      <path
        d="M8.66797 16.0137C12.3959 16.0137 15.418 12.9916 15.418 9.26367C15.418 5.53575 12.3959 2.51367 8.66797 2.51367C4.94005 2.51367 1.91797 5.53575 1.91797 9.26367C1.91797 12.9916 4.94005 16.0137 8.66797 16.0137Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function ReportIssueIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 15.75C12.7279 15.75 15.75 12.7279 15.75 9C15.75 5.27208 12.7279 2.25 9 2.25C5.27208 2.25 2.25 5.27208 2.25 9C2.25 12.7279 5.27208 15.75 9 15.75Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path d="M9 6V9.75M9 12H9.0075" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

interface PathCard {
  icon: () => React.JSX.Element;
  eyebrow?: string;
  title: string;
  description: string;
  cta?: string;
  href?: string;
  current?: boolean;
}

const pathCards: PathCard[] = [
  {
    icon: ShieldIcon,
    eyebrow: "CURRENT PAGE",
    title: "Safety overview",
    description: "This hub — explains the architecture and routing.",
    current: true,
  },
  {
    icon: AlertTriangleIcon,
    title: "Rider safety",
    description: "Rider-specific urgent safety and SOS information.",
    cta: "Open Rider safety",
    href: "/rider-safety",
  },
  {
    icon: AlertTriangleIcon,
    title: "Driver safety",
    description: "Driver-specific urgent safety and SOS information.",
    cta: "Open Driver safety",
    href: "/driver-safety",
  },
  {
    icon: AccessibilityPlusIcon,
    title: "Accessibility",
    description: "Assistance requirements, capability matching and accessible interactions.",
    cta: "Open Accessibility",
    href: "/accessibility",
  },
  {
    icon: CommunityCheckIcon,
    title: "Community guidelines",
    description: "Approved behavior and conduct expectations.",
    cta: "Open Community guidelines",
    href: "/safety/community-guidelines",
  },
  {
    icon: ReportIssueIcon,
    title: "Report an issue",
    description: "Non-emergency issue path — severe safety concerns divert to Safety.",
    cta: "Open Report an issue",
    href: "/ride-help",
  },
];

export default function SafetyPathCardsSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-5 px-6 sm:px-10 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          Six destinations, one architecture
        </span>
        <h2 className="max-w-[600px] font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.38px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[42.56px]">
          Where each safety concern belongs
        </h2>

        <div className="grid w-full grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {pathCards.map((card) => {
            const Icon = card.icon;
            const cardContent = (
              <>
                {card.current && (
                  <span className="font-['Inter'] text-[10.5px] font-bold tracking-[0.21px] text-[#2457ff]">
                    {card.eyebrow}
                  </span>
                )}
                <div className="flex size-[38px] items-center justify-center rounded-[11px] bg-white">
                  <Icon />
                </div>
                <h3 className="pt-1.5 font-['Space_Grotesk'] text-[15.5px] font-bold tracking-[-0.155px] text-[#12131c]">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#4b4e57]">
                  {card.description}
                </p>
                {card.cta && card.href && (
                  <Link
                    href={card.href}
                    className="font-['Inter'] text-[12.5px] font-bold text-[#2457ff] transition-colors hover:text-[#12131c]"
                  >
                    {card.cta} →
                  </Link>
                )}
              </>
            );

            return card.current ? (
              <div
                key={card.title}
                className="flex flex-col items-start gap-2 rounded-[20px] border border-[#2457ff] bg-[#e6f9f6] px-6 pt-[23px] pb-9"
              >
                {cardContent}
              </div>
            ) : (
              <div
                key={card.title}
                className="flex flex-col items-start gap-2 rounded-[20px] border border-[#e4e2db] bg-white px-6 py-6"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
