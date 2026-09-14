import Image from "next/image";
import Link from "next/link";

export default function DriverAppHero() {
  return (
    <section className="bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          <div className="w-full lg:w-[45%] space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold text-gray-900 leading-tight font-heading tracking-tight">
              Driver app
            </h1>
            <p className="text-[17px] text-gray-600 leading-[1.6] max-w-lg font-sans">
              Use the Driver app to move through the driver journey — from readiness and availability to ride offers, pickup and trip execution, earnings, payout status, safety and account review where those capabilities are enabled for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="#" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-md text-white bg-[#2457ff] hover:bg-blue-700 transition-colors">
                Get the Driver app
              </Link>
              <Link href="#" className="inline-flex justify-center items-center px-6 py-3 border border-gray-200 text-sm font-semibold rounded-md text-gray-900 bg-white hover:bg-gray-50 transition-colors">
                See how it works
              </Link>
            </div>
          </div>
          <div className="w-full lg:w-[50%]">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/3] bg-gray-100">
              <Image src="/images/zoikoRider_DriverResource_driver_app/Driver using the Zoiko Rides Driver app on their phone.png" alt="Driver App" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
