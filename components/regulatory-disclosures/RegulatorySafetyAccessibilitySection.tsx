import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RegulatorySafetyAccessibilitySection() {
  const cards = [
    {
      title: "Safety",
      subtitle: "Our safety approach",
      href: "/safety",
    },
    {
      title: "Accessibility statement",
      subtitle: "Current approach & barriers",
      href: "/accessibility-statement",
    },
  ];

  return (
    <section id="safety-accessibility" className="w-full py-20 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Safety &amp; accessibility
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Regulatory summaries for these areas
          </h2>
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
            For the full picture — not just regulatory summary — visit the dedicated pages below.
          </p>
        </div>

        <div className="w-full max-w-[640px] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="p-4 sm:p-5 rounded-2xl border border-stone-200 bg-white flex flex-col justify-between items-start gap-3 hover:border-blue-300 hover:shadow-xs transition-all group"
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
