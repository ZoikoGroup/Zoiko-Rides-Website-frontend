import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CoverageAreas() {
  return (
    <section className="w-full py-20 px-6 bg-[#FBFCFF]">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-3xl">
          <h2 className="text-[#1A1D29] text-3xl md:text-4xl font-bold font-heading mb-4">
            Airport coverage and service areas
          </h2>
          <p className="text-[#666666] text-base font-inter">
            Understanding the relationship between general coverage and airport service availability.
          </p>
        </ScrollReveal>

        <ScrollReveal className="w-full p-8 md:p-12 bg-[#2457FF0A] rounded-2xl border-8 border-[#2457FF] flex flex-col gap-8">
          <h3 className="text-[#1A1D29] text-xl font-bold font-heading">Important to Know</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col gap-3">
              <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Coverage ≠ Airport Service</h4>
              <p className="text-[#666666] text-sm font-inter leading-relaxed">
                An airport may be geographically within a <br />
                coverage area, but airport-specific services follow <br />
                separate operational rules and must be explicitly <br />
                published.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Source-Based Publication</h4>
              <p className="text-[#666666] text-sm font-inter leading-relaxed">
                Airport service availability is determined by approved operational and regulatory requirements, not by market coverage alone.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Request from Anywhere</h4>
              <p className="text-[#666666] text-sm font-inter leading-relaxed">
                You can request a ride to or from an airport even if you&apos;re outside the coverage area. Airport eligibility depends on the airport itself, not your origin.
              </p>
            </div>
          </div>
          
          <div className="pt-6 border-t border-[#D1D3D8]">
            <p className="text-[#666666] text-sm font-inter leading-relaxed">
              Check our <Link href="/where-we-ride-coverage-area" className="text-[#4A5FD9] font-semibold hover:underline">Coverage Area</Link> page to see all geographic service zones and airport availability in your region.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}