import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function CurrentnessLegalStatusSection() {
  return (
    <section className="w-full border-b-[3px] border-[#ff6d00] bg-white lg:hidden">
      <ScrollReveal className="flex w-full flex-col items-center gap-6 px-8 py-8">
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#666]">
            Last Reviewed
          </span>
          <span className="font-['Inter'] text-[20.8px] font-bold text-[#0e1e4c]">
            December 14, 2024
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#666]">
            Version
          </span>
          <span className="font-['Inter'] text-[20.8px] font-bold text-[#0e1e4c]">
            2.1.0
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#666]">
            Status
          </span>
          <span className="inline-flex w-fit items-center justify-center rounded bg-[#d4edda] px-3 py-[5px] font-['Inter'] text-[12.8px] font-semibold text-[#155724]">
            ✓ Effective
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#666]">
            Legal Notice
          </span>
          <span className="font-['Inter'] text-[15.2px] font-bold leading-[24.32px] text-[#0e1e4c]">
            All content and branding owned by Zoiko Rides Inc.
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}
