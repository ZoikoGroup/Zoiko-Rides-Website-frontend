"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

const LEGAL_NAV = [
  { label: "Terms", href: "/terms", active: false },
  { label: "Privacy", href: "/privacy", active: true },
  { label: "Cookies", href: "/cookies", active: false },
  { label: "Cookie settings", href: "/cookie-settings", active: false },
  { label: "Accessibility statement", href: "/accessibility-statement", active: false },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures", active: false },
  { label: "Intellectual property", href: "/legal/intellectual-property", active: false },
];

export function PrivacyHeroSection() {
  return (
    <section className="bg-white border-b border-stone-200 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
          {/* Left Sidebar Navigation */}
          <ScrollReveal delay={0.05} className="w-full lg:w-64 shrink-0">
            <div className="bg-zinc-900 rounded-2xl p-6 text-white shadow-sm">
              <div className="text-white text-xs font-bold font-['Space_Grotesk'] uppercase tracking-wide pb-4 border-b border-zinc-800">
                Legal &amp; Privacy
              </div>
              <div className="pt-4 flex flex-col gap-2.5">
                {LEGAL_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-sm font-['Inter'] transition-colors py-1 ${
                      item.active
                        ? "text-white font-semibold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Main Content */}
          <div className="flex-1 flex flex-col items-start gap-6">
            <ScrollReveal>
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Privacy
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] lg:leading-[54px]">
                Privacy
              </h1>
              <p className="mt-4 text-base leading-7 text-gray-600 font-['Inter'] max-w-2xl">
                This notice explains, in plain language, how Zoiko Rides handles personal data
                for the service and scope it applies to — what we collect, why, who it&apos;s shared
                with, and the rights you have over it.
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#at-a-glance"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors font-['Inter']"
                >
                  Understand our privacy approach
                </a>
                <a
                  href="#rights-requests"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-stone-50 transition-colors font-['Inter']"
                >
                  Privacy rights &amp; requests
                </a>
              </div>
            </ScrollReveal>

            {/* Metadata Card */}
            <ScrollReveal delay={0.15} className="w-full">
              <div className="w-full max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 shadow-sm">
                <div>
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Notice version
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900 font-['Inter']">
                    Current
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Status
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900 font-['Inter']">
                    Publicly effective
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Applies to
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900 font-['Inter']">
                    Riders (this scope)
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase tracking-wide">
                    Cookies
                  </div>
                  <Link
                    href="/cookie-settings"
                    className="mt-1 inline-flex items-center text-sm font-semibold text-blue-800 hover:text-blue-600 font-['Inter']"
                  >
                    Manage settings →
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Disclaimer */}
            <ScrollReveal delay={0.2} className="w-full">
              <div className="flex items-start gap-2.5 text-gray-500 text-xs font-['Inter'] max-w-2xl">
                <Info className="size-4 shrink-0 text-gray-400 mt-0.5" />
                <p>
                  This page supports understanding. The current, source-approved Privacy notice remains the operative version.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
