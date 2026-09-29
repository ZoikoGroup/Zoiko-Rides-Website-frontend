import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0">
        <Image src="/images/home/final-cta-bg.png" alt="" fill className="object-cover" />
        <div />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 py-40 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Your next ride starts here.</h2>
          <p className="mt-4 text-white/70">
            Enter a destination above, or get the app to book on the go.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-ride"
              className="rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
            >
              Plan a ride
            </Link>
            <Link
              href="/download-app"
              className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Get the app
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
