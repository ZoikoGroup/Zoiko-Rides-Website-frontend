import { ScrollReveal } from "@/components/shared/ScrollReveal";
"use client";

const excludedDataTags = [
  "Traveler names",
  "Live trip details",
  "Payment or card info",
  "Safety incident details",
  "Passwords or credentials",
];

export default function DataBoundaryNoticeSection() {
  return (
    <ScrollReveal>
<section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start gap-5 rounded-[20px] border border-blue-100 bg-[#E5F2F8] p-6 shadow-xs sm:p-8 md:flex-row md:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-bold text-[#0A2540] sm:text-lg">
                This is organization-level context, not traveler or trip data
              </h3>
              <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#425466] sm:text-sm">
                Please don&apos;t include any of the following in the message field:
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {excludedDataTags.map((tag, index) => (
                <span
                  key={index}
                  className="rounded-full bg-white px-3.5 py-1.5 font-['Space_Grotesk'] text-xs font-semibold text-[#0A2540] shadow-xs"
                >
                  {tag}
                </span>
              )
  </ScrollReveal>
  );
}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
