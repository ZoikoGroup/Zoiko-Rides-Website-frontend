"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HumanReviewAiAppealsSection() {
  return (
    <section className="w-full bg-[#0c1323] pt-[79px] pb-20 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-5 px-6 sm:px-10 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#9da2b3]">
          Human-governed, evidence-based
        </span>
        <h2 className="max-w-[600px] font-['Space_Grotesk'] text-[38px] font-bold leading-[42.56px] tracking-[-0.38px] text-white sm:text-4xl md:text-[40px]">
          Human review, AI &amp; claims
        </h2>

        <div className="flex w-full flex-col items-stretch gap-4 pt-2 lg:flex-row">
          <div className="flex flex-1 flex-col items-start gap-2.5 rounded-[20px] border border-[#2a2c3a] bg-[rgba(27,29,43,0.88)] p-6 backdrop-blur-[2px]">
            <h3 className="font-['Space_Grotesk'] text-[15.5px] font-bold tracking-[-0.155px] text-white">
              AI, human review &amp; appeals
            </h3>
            <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#8b8fa3]">
              AI may help triage, summarize or flag anomalies — it does not autonomously
              resolve serious incidents or permanently deactivate a driver.
            </p>
            <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#8b8fa3]">
              A risk or identity signal can trigger review; the signal itself is not guilt
              or a final adverse action. Consequential safety decisions retain
              human-governed review, and a shared human-review service supports appeals for
              safety, quality, fraud or earnings adverse actions where applicable.
            </p>
            <div className="mt-1 w-full border-t border-[#2a2c3a] pt-2.5">
              <p className="font-['Inter'] text-[12.5px] italic leading-5 text-[#c7cada]">
                Decision context supports review and traceability — model or risk thresholds
                are never exposed publicly.
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col items-start gap-2.5 rounded-[20px] border border-[#2a2c3a] bg-[rgba(27,29,43,0.88)] p-6 backdrop-blur-[2px]">
            <h3 className="font-['Space_Grotesk'] text-[15.5px] font-bold tracking-[-0.155px] text-white">
              Claims &amp; insurance boundary
            </h3>
            <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#8b8fa3]">
              A Safety Case owns incident actions, evidence, escalation, disposition and
              appeal linkage. An insurance claim is a separate process that can reference
              the incident, trip period, insurer, evidence and legal hold.
            </p>
            <div className="mt-1 w-full border-t border-[#2a2c3a] pt-2.5">
              <p className="font-['Inter'] text-[12.5px] italic leading-5 text-[#c7cada]">
                &ldquo;A safety case and an insurance claim are separate records that can be
                linked when a claim applies.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
