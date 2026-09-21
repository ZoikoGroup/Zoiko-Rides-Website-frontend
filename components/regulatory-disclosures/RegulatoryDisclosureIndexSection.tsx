"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function CommercialLegalIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

function LicencesIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function InsuranceClaimsIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="4" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PricingTaxIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="3" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

function WorkerAlgorithmicIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <path d="M7 12h2M13 12h4" />
    </svg>
  );
}

function PrivacyReportingIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function SafetyAccessibilityIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}

function ChangesHistoryIcon({ className = "size-4 text-blue-600" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function EmptyStateDisclosureIcon({ className = "size-6 text-gray-400" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="3" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

const CATEGORIES = [
  {
    title: "Commercial & legal roles",
    desc: "Who operates, issues invoices, and holds each role.",
    href: "#commercial-roles",
    Icon: CommercialLegalIcon,
  },
  {
    title: "Licences & authorizations",
    desc: "Approved public authorization records.",
    href: "#licences",
    Icon: LicencesIcon,
  },
  {
    title: "Insurance & claims",
    desc: "Approved summary and how claims are handled.",
    href: "#insurance",
    Icon: InsuranceClaimsIcon,
  },
  {
    title: "Pricing, tax & receipts",
    desc: "How pricing, tax and reporting disclosures work.",
    href: "#pricing",
    Icon: PricingTaxIcon,
  },
  {
    title: "Worker & algorithmic",
    desc: "Monitoring, automated decisions, and appeal rights.",
    href: "#worker",
    Icon: WorkerAlgorithmicIcon,
  },
  {
    title: "Privacy & reporting",
    desc: "Regulatory data and reporting disclosures.",
    href: "#privacy-reporting",
    Icon: PrivacyReportingIcon,
  },
  {
    title: "Safety & accessibility",
    desc: "Approved regulatory summaries for these areas.",
    href: "#safety-accessibility",
    Icon: SafetyAccessibilityIcon,
  },
  {
    title: "Changes & history",
    desc: "Corrections and superseded disclosures.",
    href: "#history",
    Icon: ChangesHistoryIcon,
  },
];

export function RegulatoryDisclosureIndexSection() {
  const handleScroll = (href: string) => {
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="index" className="w-full py-16 sm:py-20 bg-stone-100 border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-8">
        <ScrollReveal className="max-w-[760px] flex flex-col items-center gap-2.5 text-center">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Disclosure index
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Browse by category
          </h2>
        </ScrollReveal>

        {/* 8 Category Cards Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat, idx) => {
            const IconComponent = cat.Icon;
            return (
              <ScrollReveal
                key={cat.title}
                delay={idx * 0.04}
                className="p-6 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-between items-start gap-4 shadow-sm min-h-[190px] hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-start gap-2.5 w-full">
                  <div className="size-9 bg-indigo-50/70 rounded-xl flex items-center justify-center shrink-0">
                    <IconComponent className="size-4 text-blue-600" />
                  </div>
                  <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-5 pt-1">
                    {cat.title}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-[13px] font-normal font-['Inter'] leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleScroll(cat.href)}
                  className="text-blue-600 text-xs font-semibold font-['Inter'] leading-5 hover:underline cursor-pointer pt-1 inline-flex items-center gap-1"
                >
                  View →
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Empty State Card */}
        <ScrollReveal delay={0.35} className="w-full max-w-[640px]">
          <div className="w-full p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-start items-center text-center gap-2 mt-2 shadow-sm">
            <EmptyStateDisclosureIcon className="size-6 text-gray-400 mb-1" />
            <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
              No disclosure records published for this context yet
            </h3>
            <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5 max-w-[460px]">
              Once approved records exist for your selected market, product, and audience, they&apos;ll appear here with a title, scope, and effective date.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
