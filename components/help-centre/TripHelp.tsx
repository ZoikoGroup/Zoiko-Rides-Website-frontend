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
      className="w-full bg-white px-6 py-16 sm:px-12 lg:px-16 xl:px-36 scroll-mt-20"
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
            <p className="text-base leading-6 text-zinc-700 font-['Inter']">
              Sign in to see your recent rides and get help with a specific trip.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="#"
              className="rounded-[999px] bg-blue-600 px-7 py-3.5 text-center text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Sign in
            </Link>
            <Link
              href="#report-issue"
              className="text-sm font-semibold text-blue-600 underline font-['Inter'] hover:text-blue-800 transition-colors"
            >
              Preview signed-in view
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.15}
          className="self-stretch flex-1 p-5 bg-gray-900 rounded-2xl inline-flex flex-col justify-start items-start gap-2.5"
        >
          <div className="self-stretch inline-flex justify-between items-center">
            <div className="size- inline-flex flex-col justify-start items-start">
              <div className="justify-center text-stone-300 text-xs font-normal font-['Inter']">
                Recent rides
              </div>
            </div>
            <div className="size- inline-flex flex-col justify-start items-start">
              <div className="justify-center text-stone-300 text-xs font-normal font-['Inter']">
                Signed in
              </div>
            </div>
          </div>

          {rides.map((ride, index) => (
            <div
              key={ride.label}
              className={`self-stretch ${
                index === 0 ? "px-4 pt-5 pb-4" : "p-4"
              } bg-white/5 rounded-xl outline outline-1 outline-offset-[-1px] outline-white/10 inline-flex justify-between items-center gap-4`}
            >
              <div className="inline-flex flex-col justify-start items-start gap-1">
                <div className="self-stretch flex flex-col justify-start items-start">
                  <div className="justify-center text-white text-sm font-semibold font-['Space_Grotesk']">
                    {ride.label}
                  </div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start">
                  <div className="justify-center text-stone-300 text-xs font-normal font-['Inter']">
                    {ride.meta}
                  </div>
                </div>
              </div>
              <button
                className="shrink-0 px-4 py-2 bg-white rounded-[999px] inline-flex flex-col justify-center items-center transition-colors hover:bg-stone-200"
              >
                <span className="text-center justify-center text-zinc-900 text-xs font-semibold font-['Inter']">
                  Get help
                </span>
              </button>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
