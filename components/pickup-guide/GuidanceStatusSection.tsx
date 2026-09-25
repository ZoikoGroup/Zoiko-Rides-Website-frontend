import { AlertCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATUS_STATES = [
  {
    name: "Current",
    description: "Approved and up to date",
    dotColor: "bg-emerald-500",
  },
  {
    name: "Limited",
    description: "Partial guidance available",
    dotColor: "bg-amber-500",
  },
  {
    name: "Temporarily changed",
    description: "Replacement instruction active",
    dotColor: "bg-orange-500",
  },
  {
    name: "Unknown",
    description: "Not yet verified for this context",
    dotColor: "bg-slate-400",
  },
  {
    name: "Unavailable",
    description: "No guidance published",
    dotColor: "bg-rose-500",
  },
  {
    name: "Source unavailable",
    description: "Guidance source can't be reached",
    dotColor: "bg-slate-500",
  },
];

export function GuidanceStatusSection() {
  return (
    <section className="bg-[#F8F9FA] py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-3">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            GUIDANCE STATUS
          </span>
          <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Know the state before you follow any step.
          </h2>
          <p className="max-w-2xl font-sans text-base text-slate-600">
            Every instruction below is tied to one of six explicit states — never shown
            as current by default.
          </p>
        </ScrollReveal>

        {/* Temporary Change Alert Card */}
        <ScrollReveal delay={0.1} className="mt-8">
          <div className="flex items-start gap-4 rounded-2xl border border-amber-300 bg-[#FFFBEB] p-5 sm:p-6">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-sm font-bold text-white shadow-sm">
              !
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-heading text-base font-bold text-gray-900">
                Temporary change in effect
              </h3>
              <p className="font-sans text-sm leading-relaxed text-slate-700">
                Standard rideshare pickup guidance for this terminal has been
                temporarily replaced. Follow the replacement instruction below while
                it&apos;s in effect — it overrides the general guidance further down this
                page.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Six States Grid */}
        <ScrollReveal delay={0.2} className="mt-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STATUS_STATES.map((state) => (
              <div
                key={state.name}
                className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${state.dotColor}`} />
                  <span className="font-heading text-xs font-bold text-gray-900">
                    {state.name}
                  </span>
                </div>
                <p className="font-sans text-xs text-slate-500">
                  {state.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
