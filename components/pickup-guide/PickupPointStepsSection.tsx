import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: 1,
    title: "Exit through the approved area",
    description:
      "Follow signage for ground transportation or rideshare pickup as posted at your terminal.",
  },
  {
    step: 2,
    title: "Head to the designated pickup zone",
    description:
      "Rideshare pickup is typically separated from taxi and private-vehicle zones — look for posted signage confirming the zone.",
  },
  {
    step: 3,
    title: "Wait at the marked point",
    description:
      "Stay within the marked pickup point. For booked travelers, driver and vehicle details appear once a driver is assigned in your live ride details.",
  },
];

export function PickupPointStepsSection() {
  return (
    <section id="pickup-point" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-3">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            PICKUP POINT
          </span>
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Where to go, in order
          </h2>
          <p className="max-w-xl font-sans text-base text-slate-600">
            One exact, source-backed pickup point — followed by short numbered steps to
            get there.
          </p>
        </ScrollReveal>

        {/* Highlighted Current Guidance Card */}
        <ScrollReveal delay={0.1} className="mt-8">
          <div className="rounded-2xl border-2 border-blue-600 bg-[#F8F9FA] p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 font-heading text-xs font-bold text-white">
              ✓ Current guidance
            </span>

            <h3 className="mt-4 font-heading text-xl font-semibold text-gray-900 sm:text-2xl">
              Rideshare pickup point — Terminal (per selected context)
            </h3>

            <p className="mt-1 font-sans text-xs text-slate-500">
              Applies to: standard rideshare pickup · Effective until guidance changes
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-sans text-xs leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-800">Restriction:</strong>{" "}
                this pickup point applies only to the terminal and direction selected
                above. It may differ for other terminals at the same airport.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Numbered Steps */}
        <ScrollReveal delay={0.2} className="mt-6 flex flex-col">
          {STEPS.map((item, index) => (
            <div
              key={item.step}
              className={`flex items-start gap-5 py-6 ${
                index > 0 ? "border-t border-slate-200" : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0C1424] font-heading text-base font-bold text-white shadow-xs">
                {item.step}
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-heading text-base font-bold text-gray-900">
                  {item.title}
                </h4>
                <p className="max-w-2xl font-sans text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        {/* Projection Disclaimer Footnote */}
        <ScrollReveal delay={0.3} className="mt-4">
          <div className="flex items-start gap-2.5 text-slate-500">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-xs bg-orange-400" />
            <p className="font-sans text-xs leading-relaxed">
              Pickup label, applicability and steps shown are illustrative placeholders
              — production content renders only from the approved
              AirportPickupGuidanceProjection for the selected airport and terminal.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
