import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function OriginSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96 lg:h-full">
            <Image src="/images/about/origin.png" alt="" fill className="object-cover" />
          </div>

          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
              Why we exist
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
              Why was Zoiko Rides established?
            </h2>
            <p className="mt-4 text-brand-navy/60">
              Transport capacity already exists in cities and regions, but too much of it is
              fragmented across individual drivers, fleets, booking systems, airport processes and
              local operating rules.
            </p>
            <p className="mt-4 text-brand-navy/60">
              Zoiko Rides was established to bring those pieces together through one governed
              mobility platform — so journeys can be easier to find, plan, understand and operate,
              without making company-owned vehicles the prerequisite for scale.
            </p>

            <blockquote className="mt-6 border-l-2 border-brand-blue pl-4 italic text-brand-navy/60">
              &ldquo;The question we started from wasn&apos;t &ldquo;how many vehicles can we
              own&rdquo; — it was &ldquo;how can existing, qualified transport capacity be
              connected, governed and made more useful?&rdquo;&rdquo;
            </blockquote>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
