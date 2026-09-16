import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FeesPricing() {
  return (
    <section className="w-full py-20 px-6 bg-[#FBFCFF]/30">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-3xl">
          <h2 className="text-[#1A1D29] text-3xl md:text-4xl font-bold font-heading mb-4">
            Fees & pricing transparency
          </h2>
          <p className="text-[#666666] text-base font-inter">
            Understanding airport-specific charges and how pricing works.
          </p>
        </ScrollReveal>

        <ScrollReveal className="w-full max-w-4xl p-8 md:p-12 bg-white rounded-2xl border-2 border-[#D1D3D8] flex flex-col gap-8">
          <h3 className="text-[#1A1D29] text-2xl font-bold font-heading pb-4 border-b border-[#D1D3D8]">
            Airport Service Charges
          </h3>
          
          <div className="flex flex-col gap-6">
            <div className="pb-6 border-b border-[#D1D3D8] flex justify-between items-start gap-4">
              <div>
                <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Base Fare</h4>
                <p className="text-[#666666] text-sm font-inter mt-1">Starting cost for your ride</p>
              </div>
              <div className="text-right">
                <p className="text-[#1A1D29] text-base font-bold font-inter">Variable</p>
                <p className="text-[#666666] text-xs font-inter mt-1">Shown in quote</p>
              </div>
            </div>
            
            <div className="pb-6 border-b border-[#D1D3D8] flex justify-between items-start gap-4">
              <div>
                <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Airport Facility Fee</h4>
                <p className="text-[#666666] text-sm font-inter mt-1">Airport-specific operational charge</p>
              </div>
              <div className="text-right">
                <p className="text-[#1A1D29] text-base font-bold font-inter">Included</p>
                <p className="text-[#666666] text-xs font-inter mt-1">In your quote</p>
              </div>
            </div>
            
            <div className="pb-6 flex justify-between items-start gap-4">
              <div>
                <h4 className="text-[#1A1D29] text-base font-semibold font-inter">Toll & Local Fees</h4>
                <p className="text-[#666666] text-sm font-inter mt-1">Where applicable based on route</p>
              </div>
              <div className="text-right">
                <p className="text-[#1A1D29] text-base font-bold font-inter">Variable</p>
                <p className="text-[#666666] text-xs font-inter mt-1">Route dependent</p>
              </div>
            </div>
          </div>

          <div className="self-stretch px-8 py-8 bg-[#FBFCFF] rounded-xl border-l-4 border-l-[#4A5FD9] border-t border-r border-b border-[#D1D3D8] flex flex-col justify-start items-start">
            <div className="self-stretch flex flex-col justify-start items-start">
              <p className="text-sm font-inter leading-6">
                <span className="text-[#666666] font-bold font-inter">
                  All fees are displayed in your ride quote before you confirm your booking.{" "}
                </span>
                <span className="text-[#666666] font-normal font-inter">
                  You&apos;ll see the see the <br />exact total cost, including all applicable airport and facility charges, when you request a ride.
                </span>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}