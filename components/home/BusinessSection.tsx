import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
            Zoiko for business
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Travel for your whole team
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="grid gap-10 rounded-3xl border-2 border-dashed border-brand-navy/15 p-8 lg:grid-cols-2 lg:items-center lg:p-10">
            <div>
              <h3 className="text-xl font-semibold text-brand-navy">
                Manage employee travel in one place
              </h3>
              <p className="mt-3 text-brand-navy/60">
                Set travel policies, get consolidated invoicing, and give your team an easy way to
                book rides — where Zoiko for Business is offered.
              </p>
              <Link
                href="/business-overview"
                className="mt-6 inline-block rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
              >
                Set up Zoiko for Business
              </Link>
            </div>

            <div className="relative h-56 w-full overflow-hidden rounded-2xl sm:h-64">
              <Image src="/images/home/business.png" alt="" fill className="object-cover" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
