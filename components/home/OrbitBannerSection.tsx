import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function OrbitBannerSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-brand-blue/15 bg-brand-blue/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-brand-navy/5">
                <Image src="/images/home/orbit-thumb.png" alt="" fill className="object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-brand-blue px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    New
                  </span>
                  <p className="font-semibold text-brand-navy">Zoiko Orbit</p>
                </div>
                <p className="mt-1 text-sm text-brand-navy/60">
                  Shared rides along regular routes, where available. Usually a lower-cost way to
                  travel.
                </p>
              </div>
            </div>

            <Link
              href="https://zoikoorbit.com/"
              className="shrink-0 rounded-full border border-brand-navy/20 px-5 py-2.5 text-sm font-semibold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue hover:text-brand-blue"
            >
              Learn more
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
