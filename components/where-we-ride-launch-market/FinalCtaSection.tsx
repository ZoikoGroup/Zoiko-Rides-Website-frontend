import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function LaunchMarketFinalCtaSection() {
  return (
    <section className="relative overflow-hidden  text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/where-we-ride-launch-market/Complementary - Section 18_ Final CTA (3).png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to go?</h2>
          <p className="mt-4 text-white/70 text-xm leading-7">
            Check current availability in your area and request your first ride.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-ride"
              className="rounded-lg bg-brand-blue px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
            >
              Ride Now
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-lg border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
