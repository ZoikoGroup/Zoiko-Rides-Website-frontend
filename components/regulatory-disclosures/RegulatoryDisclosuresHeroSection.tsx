"use client";

import Link from "next/link";
import { Info } from "lucide-react";

const LEGAL_NAV = [
  { label: "Terms", href: "/terms", active: false },
  { label: "Privacy", href: "/privacy", active: false },
  { label: "Cookies", href: "/cookies", active: false },
  { label: "Cookie settings", href: "/cookie-settings", active: false },
  { label: "Accessibility statement", href: "/accessibility-statement", active: false },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures", active: true },
  { label: "Intellectual property", href: "/legal/intellectual-property", active: false },
];

export function RegulatoryDisclosuresHeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white border-b border-stone-200 py-10 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left Sidebar: Legal & Privacy Nav */}
          <div className="w-full lg:w-64 bg-gray-900 rounded-2xl p-5 lg:py-6 lg:px-5 shrink-0">
            <h3 className="text-white text-xs font-bold font-['Space_Grotesk'] uppercase leading-5 tracking-wide pb-4 lg:pb-6">
              Legal &amp; Privacy
            </h3>
            <nav className="flex flex-col gap-1">
              {LEGAL_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`py-2 text-sm font-['Inter'] leading-6 transition-colors ${
                    item.active
                      ? "text-white font-bold"
                      : "text-slate-400 font-normal hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Main Hero Content */}
          <div className="flex-1 flex flex-col items-start gap-5">
            <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Regulatory Disclosures
            </span>
            <div className="flex flex-col gap-3">
              <h1 className="text-zinc-900 text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-[50px]">
                Regulatory disclosures
              </h1>
              <p className="text-gray-600 text-base font-normal font-['Inter'] leading-6 max-w-2xl">
                Approved regulatory, commercial-role and market-specific disclosures that apply to Zoiko Rides — shown for the public context you select, without inventing a licence, right, or regulator requirement we haven&apos;t confirmed.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection("index")}
                className="h-12 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold font-['Inter'] rounded-full transition-colors cursor-pointer"
              >
                View disclosure index
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("history")}
                className="h-12 px-6 py-3 bg-white hover:bg-stone-50 text-zinc-900 text-sm font-semibold font-['Inter'] border border-stone-200 rounded-full transition-colors cursor-pointer"
              >
                See what changed
              </button>
            </div>

            {/* Meta 4-Column Card */}
            <div className="w-full max-w-[855px] p-5 sm:px-6 sm:py-5 rounded-2xl border border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 mt-2 bg-white">
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                  Source state
                </span>
                <span className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                  Publicly approved
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                  Context
                </span>
                <span className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                  General (select a market)
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                  Records published
                </span>
                <span className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                  Per registry
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                  Last reviewed
                </span>
                <span className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-6">
                  Per registry
                </span>
              </div>
            </div>

            {/* Bottom Disclaimer */}
            <div className="flex items-start gap-2.5 max-w-2xl pt-1">
              <Info className="size-4 text-gray-500 shrink-0 mt-0.5" />
              <p className="text-xs font-normal font-['Inter'] leading-5 text-gray-500">
                Every disclosure on this page maps to an approved source and version. Where a fact isn&apos;t yet approved for publication, we say so rather than estimate it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
