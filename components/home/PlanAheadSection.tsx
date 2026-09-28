import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CARDS = [
  {
    image: "/images/home/plan-schedule.png",
    badge: "Scheduled rides",
    title: "Book ahead of time",
    description:
      "Set your pickup time in advance — for early flights, late meetings, or anything you'd rather not leave to chance.",
    cta: "Schedule a ride",
    href: "/schedule-ride",
  },
  {
    image: "/images/home/plan-airport.png",
    badge: "Airport rides",
    title: "Pickup and drop-off, sorted",
    description:
      "Get matched with drivers familiar with terminal pickup points, so meeting your ride is straightforward on both ends.",
    cta: "Set up an airport ride",
    href: "/airport-rides",
  },
];

export function PlanAheadSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
            Plan ahead
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            For the trips you can&apos;t be late for
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {CARDS.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.12}>
              <div className="group h-full overflow-hidden rounded-2xl border border-brand-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/10">
                <div className="relative h-56 w-full overflow-hidden bg-brand-navy/5">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                    {card.badge}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-brand-navy">{card.title}</h3>
                  <p className="mt-2 text-sm text-brand-navy/60">{card.description}</p>
                  <Link
                    href={card.href}
                    className="mt-5 inline-block rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-semibold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue hover:text-brand-blue"
                  >
                    {card.cta}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
