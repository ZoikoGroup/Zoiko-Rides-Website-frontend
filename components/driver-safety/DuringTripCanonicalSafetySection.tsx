"use client";


const tripStates = [
  {
    title: "Normal trip",
    description:
      "Route, trip context and approved in-app communication remain available throughout, alongside a directly reachable safety trigger.",
  },
  {
    title: "Signal detected",
    description:
      "An unexpected stop, route deviation, device/identity mismatch or crash-like pattern may inform triage — when freshness and source support it.",
  },
  {
    title: "Recovery",
    description:
      "Current safety/case status is shown at an approved level, with a non-emergency follow-up route where appropriate — never someone else's private details.",
  },
];

export default function DuringTripCanonicalSafetySection() {
  return (
    <section className="relative w-full bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            During The Trip
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Trip state stays canonical, safety stays reachable
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-600">
            The active trip owns the physical journey. Analytics and signals inform safety review — they never override live trip state.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {tripStates.map((item, index) => {
            return (
              <div
                key={index}
                className="group flex flex-col justify-start gap-3 rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
