import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const rides = [
  { label: "Riverside Mall → Downtown", meta: "Tue, Sep 15 · 12 min" },
  { label: "Home → Airport Terminal 2", meta: "Sat, Sep 12 · 34 min" },
  { label: "Office → Home", meta: "Fri, Sep 11 · 18 min" },
];

export function TripHelp() {
  return (
    <section
      id="trip-help"
      className="w-full bg-white px-6 py-16 sm:px-12 lg:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
        <ScrollReveal className="flex flex-1 flex-col gap-5 pt-[3px]">
          <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
            TRIP-SPECIFIC HELP
          </p>
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
              Get help with a specific ride
            </h2>
            <p className="max-w-96 text-base leading-6 text-zinc-700 font-['Inter']">
              Sign in to see your recent rides and get help with a specific
              trip.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/contact"
              className="rounded-[999px] bg-blue-600 px-7 py-3.5 text-center text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Sign in
            </Link>
            <Link
              href="#report-issue"
              className="text-sm font-semibold text-blue-600 underline font-['Inter']"
            >
              Preview signed-in view
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.15}
          className="flex flex-1 flex-col rounded-2xl bg-gray-900 p-5 gap-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-300 font-['Inter']">
              Recent rides
            </span>
            <span className="text-xs text-stone-300 font-['Inter']">
              Signed in
            </span>
          </div>

          {rides.map((ride) => (
            <div
              key={ride.label}
              className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div>
                <p className="text-sm font-semibold text-white font-['Space_Grotesk']">
                  {ride.label}
                </p>
                <p className="text-xs text-stone-300 font-['Inter']">
                  {ride.meta}
                </p>
              </div>
              <Link
                href="/rider-support"
                className="shrink-0 rounded-[999px] bg-white px-4 py-2 text-xs font-semibold text-zinc-900 font-['Inter'] transition-colors hover:bg-stone-200"
              >
                Get help
              </Link>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
