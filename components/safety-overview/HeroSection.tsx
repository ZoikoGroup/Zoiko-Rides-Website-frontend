"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

function UrgentIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 7.5V10.8333M10 14.1667H10.0083" stroke="#FFB100" strokeWidth="1.83333" />
      <path
        d="M8.58409 3.24963L1.50076 14.9996C1.35556 15.251 1.27855 15.536 1.27736 15.8263C1.27617 16.1167 1.35084 16.4023 1.49397 16.6549C1.63711 16.9075 1.84374 17.1183 2.09342 17.2664C2.34309 17.4146 2.62713 17.495 2.91742 17.4996H17.0841C17.3744 17.495 17.6584 17.4146 17.9081 17.2664C18.1578 17.1183 18.3644 16.9075 18.5075 16.6549C18.6507 16.4023 18.7253 16.1167 18.7242 15.8263C18.723 15.536 18.646 15.251 18.5008 14.9996L11.4174 3.24963C11.268 3.00845 11.0594 2.80942 10.8115 2.6714C10.5635 2.53338 10.2845 2.46094 10.0008 2.46094C9.71701 2.46094 9.43796 2.53338 9.19005 2.6714C8.94213 2.80942 8.73356 3.00845 8.58409 3.24963Z"
        stroke="#FFB100"
        strokeWidth="1.83333"
      />
    </svg>
  );
}

function AccessibilityIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
        stroke="#5B8CFF"
        strokeWidth="1.83333"
      />
      <path d="M10.0013 5.83398V14.1673M6.66797 10.0007H13.3346" stroke="#5B8CFF" strokeWidth="1.83333" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
        stroke="#5B8CFF"
        strokeWidth="1.83333"
      />
      <path d="M10 6.66699V10.8337M10 13.3337H10.0083" stroke="#5B8CFF" strokeWidth="1.83333" />
    </svg>
  );
}

const pathCards = [
  {
    icon: UrgentIcon,
    title: "Rider safety",
    description: "For urgent rider safety and SOS guidance.",
    cta: "Open Rider safety",
    href: "/rider-safety",
    theme: "amber" as const,
  },
  {
    icon: UrgentIcon,
    title: "Driver safety",
    description: "For urgent driver safety and SOS guidance.",
    cta: "Open Driver safety",
    href: "/driver-safety",
    theme: "amber" as const,
  },
  {
    icon: AccessibilityIcon,
    title: "Accessibility",
    description: "Review assistance requirements and accessible ride/safety experience.",
    cta: "Open Accessibility",
    href: "/accessibility",
    theme: "neutral" as const,
  },
  {
    icon: ReportIcon,
    title: "Report an issue",
    description: "Lost item, fare, service, accessibility or other non-emergency issue.",
    cta: "Open Report an issue",
    href: "/report-an-issue",
    theme: "neutral" as const,
  },
];

export default function HeroSection() {
  return (
    <section className="w-full bg-[#0c1323] pt-14 pb-11">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-[47px] px-6 sm:px-10 lg:gap-9 lg:px-[140px]">
        <div className="flex w-full flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex w-full max-w-[640px] flex-col items-start gap-3.5">
            <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#ffb100]">
              Safety &amp; Accessibility
            </span>
            <h1 className="font-['Space_Grotesk'] text-[50px] font-bold leading-[55px] tracking-[-0.5px] text-white">
              Safety designed into every stage of the ride
            </h1>
            <p className="max-w-[560px] pt-0.5 font-['Inter'] text-[15.5px] leading-[25.58px] text-[#c7cada]">
              Understand how Zoiko Rides separates urgent safety from general
              support, connects permitted trip context to dedicated safety
              operations, preserves incident evidence, supports human review,
              and treats accessibility as a core mobility requirement.
            </p>
          </div>

          <div className="relative h-[360px] w-full shrink-0 overflow-hidden rounded-[20px] lg:flex-1">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, rgb(27,29,43) 0%, rgb(12,19,35) 100%)",
              }}
            />
            <Image
              src="/images/safety-overview/hero-urgent-safety-panel.jpg"
              alt=""
              fill
              unoptimized
              className="hidden object-cover opacity-90 lg:block"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3.5 lg:grid-cols-4">
          {pathCards.map((card) => {
            const Icon = card.icon;
            const isAmber = card.theme === "amber";
            return (
              <div
                key={card.title}
                className={`flex flex-col items-start rounded-[20px] border p-[22px] ${
                  isAmber
                    ? "border-[rgba(255,177,0,0.4)]"
                    : "border-[#2a2c3a] bg-[#1b1d2b]"
                }`}
                style={
                  isAmber
                    ? {
                        backgroundImage:
                          "linear-gradient(160deg, rgb(42,20,0) 0%, rgb(18,19,28) 100%)",
                      }
                    : undefined
                }
              >
                <div
                  className={`mb-3.5 flex size-[42px] items-center justify-center rounded-xl ${
                    isAmber ? "bg-[rgba(255,177,0,0.15)]" : "bg-[rgba(91,140,255,0.15)]"
                  }`}
                >
                  <Icon />
                </div>
                <h3 className="pb-1.5 font-['Space_Grotesk'] text-[15.5px] font-bold tracking-[-0.155px] text-white">
                  {card.title}
                </h3>
                <p className="pb-4 font-['Inter'] text-[12.5px] leading-5 text-[#b9bcc8]">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className={`inline-flex w-full items-center justify-center rounded-full px-3.5 py-[11px] font-['Space_Grotesk'] text-[13.5px] font-semibold transition-colors ${
                    isAmber
                      ? "bg-[#efefef] text-black hover:bg-white"
                      : "border border-white/50 text-white hover:bg-white/10"
                  }`}
                >
                  {card.cta}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Mobile-only: quick-facts pill row + disclaimer (no desktop equivalent in this Hero) */}
        <div className="flex w-full flex-wrap items-start gap-2 lg:hidden">
          {[
            "Dedicated safety path",
            "Purpose-bound trip context",
            "Human oversight",
            "Evidence-preserving",
            "Accessibility-by-design",
          ].map((label) => (
            <span
              key={label}
              className="rounded-[999px] border border-[#2a2c3a] bg-[rgba(255,255,255,0.05)] px-[13px] pt-1.5 pb-[7.19px] font-['Space_Grotesk'] text-[12px] font-semibold whitespace-nowrap text-[#c7cada]"
            >
              {label}
            </span>
          ))}
        </div>
        <p className="w-full font-['Inter'] text-[12px] leading-[19.2px] text-[#8b8fa3] lg:hidden">
          Feature availability, response processes and market-specific
          escalation depend on approved product and market configuration.
        </p>
      </ScrollReveal>

      {/* Mobile-only: full-bleed gradient divider from Figma mobile frame */}
      <div
        aria-hidden
        className="mt-9 h-16 w-full bg-gradient-to-r from-[#241246] to-[#ff5e1a] lg:hidden"
      />
    </section>
  );
}
