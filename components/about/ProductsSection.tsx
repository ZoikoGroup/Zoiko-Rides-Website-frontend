import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionIntro } from "./shared";

const CARDS = [
  {
    image: "/images/about/scheduled-airport.png",
    badge: "Scheduled & airport rides",
    title: "Journeys that matter too much to leave to chance",
    description:
      "Some journeys carry more risk than an ordinary \"ride later\" — timing, luggage, pickup-zone rules and constrained supply. Where these products are available, Zoiko Rides is designed to plan capacity and service conditions around the journey before it happens.",
  },
  {
    image: "/images/about/where-we-ride.png",
    badge: "Where we ride",
    title: "We expand market by market",
    description:
      "A new market opens only when supply, regulation, safety and support operations, product readiness and economics are ready. If we're not in your city yet, we'd rather tell you that clearly — and let you ask to be notified — than send you through a booking journey we can't fulfil.",
    cta: "Where we ride",
    href: "/locations",
  },
];

export function ProductsSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro
            eyebrow="Products"
            heading="Scheduled rides, airports and where we ride"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {CARDS.map((card) => (
              <div
                key={card.title}
                className="group h-full overflow-hidden rounded-2xl border border-brand-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/10"
              >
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
                  {card.cta && card.href && (
                    <Link
                      href={card.href}
                      className="mt-5 inline-block rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-semibold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue hover:text-brand-blue"
                    >
                      {card.cta}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
