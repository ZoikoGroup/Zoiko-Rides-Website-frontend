import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AvailabilitySection() {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <Image src="/images/home/availability-bg.png" alt="" fill className="object-cover" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-white">
            Availability
          </p>

          <div className="mt-6 max-w-[640px] rounded-[26px] border border-[#2a2c3d] bg-[#1b1d2b] p-8 sm:p-10">
            <h2 className="text-3xl font-bold sm:text-4xl">Is Zoiko where you are?</h2>
            <p className="mt-4 text-white/60">
              Ride availability, scheduling and airport pickup all vary by city. Enter your city
              below and we&apos;ll let you know if we&apos;re already there — or when we arrive.
            </p>

            <form className="mt-8 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your city"
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand-blue focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-brand-blue focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-blue py-3 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
              >
                Tell me when Zoiko arrives
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
