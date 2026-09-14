import Image from "next/image";
import Link from "next/link";

export default function EarningsPayoutStatus() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          <div className="w-full lg:w-[45%] space-y-6">
            <div className="max-w-[556px]">
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight leading-tight">
                Understand earnings and payout status
              </h2>
              <p className="text-[17px] text-gray-600 leading-[1.6] font-sans mb-6">
                Driver compensation is calculated directly under governed earnings rules. You can see categories such as base compensation, time/distance, waiting, and scheduled/accessibility premiums where they apply to you.
              </p>
              <p className="text-[17px] text-gray-600 leading-[1.6] font-sans mb-6">
                After trip finalization, the Driver Earnings & Fare Breakdown surface shows the exact earnings basis for each trip. Statements and payout status are ledger-derived for complete transparency.
              </p>
              <Link href="#" className="text-[#2457ff] text-[15px] font-semibold hover:underline flex items-center gap-1 inline-flex">
                Explore Earnings & payments
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
          
          <div className="w-full lg:w-[50%]">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]">
              <Image src="/images/zoikoRider_DriverResource_driver_app/source/source/Overlay+Shadow.png" alt="Understand earnings and payout status" fill className="object-contain" />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
