import Link from "next/link";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function MarketNoticeBanner() {
  return (
    <section className="bg-stone-100 py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="flex flex-col items-start gap-5 rounded-[20px] bg-white p-6 sm:p-8 outline outline-1 outline-blue-600 shadow-sm md:flex-row md:items-center md:gap-6">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-blue-600">
              <Info className="size-6" />
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <h3 className="font-heading text-xl font-bold text-zinc-900">
                What &ldquo;available in this market&rdquo; means
              </h3>
              <p className="max-w-4xl font-sans text-sm leading-relaxed text-zinc-600">
                A product being enabled here doesn&apos;t mean a matching vehicle is
                available for every pickup, destination or time. For your exact
                trip&apos;s current options, timing and price, use Compare ride
                options.
              </p>
            </div>

            <Link
              href="/compare-ride-options"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-base font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              Compare ride options
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
