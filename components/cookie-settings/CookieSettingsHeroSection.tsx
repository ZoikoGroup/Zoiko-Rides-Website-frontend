"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LEGAL_NAV = [
  { label: "Terms", href: "/terms", active: false },
  { label: "Privacy", href: "/privacy", active: false },
  { label: "Cookies", href: "/cookies", active: false },
  { label: "Cookie settings", href: "/cookie-settings", active: true },
  { label: "Accessibility statement", href: "/accessibility-statement", active: false },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures", active: false },
  { label: "Intellectual property", href: "/legal/intellectual-property", active: false },
];

export function CookieSettingsHeroSection() {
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
                Cookie Settings
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight lg:leading-[52px] max-w-[702px]">
                Review and manage your optional cookies
              </h1>
              <p className="mt-3 text-base leading-6 text-gray-600 font-['Inter'] max-w-[738px]">
                Turn optional cookies and similar technologies on or off, purpose by purpose. Required processing that keeps the service working isn&apos;t listed as something to switch off.
              </p>
            </ScrollReveal>

            {/* Status Badge */}
            <ScrollReveal delay={0.1}>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-neutral-600/10 px-3.5 py-2">
                <span className="size-1.5 rounded-sm bg-orange-400 shrink-0" />
                <span className="text-xs font-semibold text-orange-400 font-['Inter'] leading-5">
                  Preference source unavailable in this environment — nothing below reflects a real saved choice.
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
