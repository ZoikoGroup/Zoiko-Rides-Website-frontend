import Image from "next/image";
import Link from "next/link";

export default function DriveApplicationHero() {
  return (
    <section className="bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[140px]">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h1 className="text-4xl md:text-[50px] font-bold text-gray-900 font-heading tracking-tight leading-[1.1]">
              Apply to drive, with every step clearly explained.
            </h1>
            <p className="text-lg text-gray-600 leading-[1.7]">
              Start or continue the source-governed driver application process. Requirements, verification steps, and availability can vary by approved market and policy. Submitting an application does not by itself mean you are eligible or ready to drive.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="#" className="inline-flex justify-center items-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-lg text-white bg-[#2563ff] hover:bg-blue-700 transition-colors">
                Start Application
              </Link>
              <Link href="#" className="inline-flex justify-center items-center px-6 py-3.5 border-2 border-gray-200 text-base font-semibold rounded-lg text-gray-900 bg-white hover:bg-gray-50 transition-colors">
                Review Requirements
              </Link>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative h-[400px] rounded-3xl overflow-hidden shadow-[0_20px_50px_0_rgba(0,0,0,0.1)]">
            <Image 
              src="/images/zoikoRides-drive-application/hero-bg.png" 
              alt="Driver smiling with vehicle during onboarding process" 
              fill 
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
