import { ScrollReveal } from "@/components/shared/ScrollReveal";
"use client";

export default function OnlyIfRelevantSection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 md:py-24">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            ONLY IF RELEVANT
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            A few more questions, only when they help
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Based on the topic you pick, we may show 1–2 extra optional fields — never a long questionnaire.
          </p>
        </div>

        {/* Box Card Preview */}
        <div className="flex w-full flex-col gap-6 rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-slate-200/80 pb-5">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 font-['Space_Grotesk'] text-xs font-bold text-blue-600">
              Example: Employee travel selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Field 1 */}
            <div className="flex flex-col gap-1 rounded-[10px] border border-slate-200 bg-slate-50/50 p-4">
              <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider text-slate-600">
                APPROX. TEAM SIZE
              </span>
              <span className="font-sans text-xs text-slate-400">Optional</span>
            </div>

            {/* Field 2 */}
            <div className="flex flex-col gap-1 rounded-[10px] border border-slate-200 bg-slate-50/50 p-4">
              <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider text-slate-600">
                TIMING
              </span>
              <span className="font-sans text-xs text-slate-400">Optional</span>
            </div>

            {/* Field 3 */}
            <div className="flex flex-col gap-1 rounded-[10px] border border-slate-200 bg-slate-50/50 p-4">
              <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider text-slate-600">
                PRIMARY GEOGRAPHY
              </span>
              <span className="font-sans text-xs text-slate-400">Optional</span>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
