import Link from "next/link";
import { Accessibility, Calendar, CirclePlus, Flag, Plane } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PATHWAYS = [
  {
    eyebrow: "ALWAYS REACHABLE",
    title: "Accessibility",
    description:
      "Explore accessibility support, or compare with your requirements — never buried behind a product filter.",
    cta: "Explore accessibility",
    href: "/accessibility",
    Icon: CirclePlus,
    isFeatured: true,
  },
  {
    eyebrow: "WHERE ENABLED",
    title: "Schedule a ride",
    description:
      "Plan ahead where scheduling is live for this market and product.",
    cta: "Schedule a ride",
    href: "/schedule-ride",
    Icon: Calendar,
    isFeatured: false,
  },
  {
    eyebrow: "WHERE ENABLED",
    title: "Airport rides",
    description:
      "Shown only where the airport relationship is live and approved.",
    cta: "Explore airport rides",
    href: "/airport-rides",
    Icon: Flag,
    isFeatured: false,
  },
];

export function WhereProductsLeadSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-2 pb-10">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-500">
            GO FURTHER
          </span>
          <h2 className="font-heading text-3xl font-bold text-zinc-900 sm:text-4xl">
            Where these products lead
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PATHWAYS.map((card, idx) => (
            <ScrollReveal
              key={card.title}
              delay={idx * 0.1}
              className={`flex flex-col justify-between rounded-[20px] p-6 transition duration-200 hover:shadow-md ${
                card.isFeatured
                  ? "outline outline-1 outline-blue-600"
                  : "outline outline-1 outline-stone-200"
              }`}
            >
              <div className="flex flex-col gap-3">
                <span className="font-heading text-xs font-bold tracking-tight text-zinc-500">
                  {card.eyebrow}
                </span>

                <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-blue-600">
                  <card.Icon className="size-5" />
                </div>

                <h3 className="font-heading text-lg font-bold text-zinc-900">
                  {card.title}
                </h3>

                <p className="min-h-[50px] font-sans text-xs leading-5 text-zinc-600">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={card.href}
                  className="inline-flex w-full items-center justify-center rounded-full outline outline-1 outline-zinc-900 py-3 text-center font-sans text-sm font-bold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
                >
                  {card.cta}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
