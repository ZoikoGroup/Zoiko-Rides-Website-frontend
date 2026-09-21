"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LEGAL_NAV = [
  { label: "Terms", href: "/terms", active: false },
  { label: "Privacy", href: "/privacy", active: false },
  { label: "Cookies", href: "/cookies", active: false },
  { label: "Cookie settings", href: "/cookie-settings", active: false },
  { label: "Accessibility statement", href: "/accessibility-statement", active: true },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures", active: false },
  { label: "Intellectual property", href: "/legal/intellectual-property", active: false },
];

export function AccessibilityStatementHeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white border-b border-stone-200 py-12 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
          {/* Left Sidebar Navigation */}
          <ScrollReveal delay={0.05} className="w-full lg:w-64 shrink-0">
            <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-sm">
              <div className="text-white text-xs font-bold font-['Space_Grotesk'] uppercase tracking-wide pb-4 border-b border-gray-800">
                Legal &amp; Privacy
              </div>
              <div className="pt-4 flex flex-col gap-2.5">
                {LEGAL_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-sm font-['Inter'] transition-colors py-1 ${
                      item.active
                        ? "text-white font-bold"
                        : "text-slate-400 hover:text-white font-normal"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Main Content */}
          <div className="flex-1 flex flex-col items-start gap-5 pt-1">
            <ScrollReveal>
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Accessibility Statement
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight lg:leading-[52px] max-w-[702px]">
                Accessibility at Zoiko Rides
              </h1>
              <p className="mt-3 text-base leading-6 text-gray-600 font-['Inter'] max-w-[738px]">
                This statement explains our current approach to digital accessibility and ride-related assistance, what&apos;s been verified so far, known limitations, and how to report a barrier. We don&apos;t describe the service as &quot;fully accessible&quot; or &quot;compliant&quot; unless that&apos;s backed by approved evidence.
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("our-approach")}
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer shadow-sm"
                >
                  Review our approach
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("report-barrier")}
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 outline outline-1 outline-offset-[-1px] outline-stone-200 hover:bg-stone-50 transition-colors cursor-pointer shadow-sm"
                >
                  Report an accessibility barrier
                </button>
              </div>
            </ScrollReveal>

            {/* 4-Item Metadata Card */}
            <ScrollReveal delay={0.15} className="w-full max-w-[780px] pt-1">
              <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-5 sm:px-6 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 shadow-sm">
                <div className="flex flex-col gap-1">
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Statement version
                  </div>
                  <div className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                    Current
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Review status
                  </div>
                  <div className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                    Per registry
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Evidence status
                  </div>
                  <div className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                    Not yet established
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Scope
                  </div>
                  <div className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                    This statement&apos;s surfaces only
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Bottom Urgent Safety Note */}
            <ScrollReveal delay={0.2} className="pt-1">
              <div className="inline-flex items-start gap-2.5 max-w-[640px]">
                <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                  <svg className="size-3.5 text-gray-500" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 1.5l5 2.5v4c0 3.5-3 5.5-5 6.5-2-1-5-3-5-6.5v-4L8 1.5z" />
                    <line x1="8" y1="5.5" x2="8" y2="8.5" />
                    <circle cx="8" cy="11" r="0.5" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <p className="text-xs font-normal text-gray-500 font-['Inter'] leading-5">
                  Urgent safety issue? Use Safety, not general accessibility feedback — it&apos;s routed separately and won&apos;t be delayed by this page.{" "}
                  <Link href="/safety" className="text-blue-600 hover:underline font-normal inline-flex items-center">
                    Go to Safety →
                  </Link>
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
