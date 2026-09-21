import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RegulatoryPrivacyReportingSection() {
  const cards = [
    {
      title: "Privacy",
      subtitle: "Data use & rights",
      href: "/privacy",
    },
    {
      title: "Data requests",
      subtitle: "Access & deletion",
      href: "/privacy",
    },
    {
      title: "Cookies",
      subtitle: "Technology disclosure",
      href: "/cookies",
    },
  ];

  return (
    <section id="privacy-reporting" className="w-full py-20 bg-stone-100 border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Privacy &amp; reporting
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Data-protection &amp; regulatory reporting
          </h2>
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
            This page cross-references these at a high level only — Privacy holds the authoritative detail and your rights.
          </p>
        </div>

        <div className="w-full max-w-[820px] grid grid-cols-1 sm:grid-cols-3 gap-4">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="p-4 sm:p-5 bg-white rounded-2xl border border-stone-200 flex flex-col justify-between items-start gap-3 hover:border-blue-300 hover:shadow-xs transition-all group"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-5 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <span className="text-gray-500 text-xs font-normal font-['Inter'] leading-5">
                  {card.subtitle}
                </span>
              </div>
              
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
