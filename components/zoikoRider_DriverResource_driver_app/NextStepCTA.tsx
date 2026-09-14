import Link from "next/link";

export default function NextStepCTA() {
  return (
    <section 
      className="relative py-24 md:py-32 bg-cover bg-center overflow-hidden" 
      style={{ backgroundImage: `url('/images/zoikoRider_DriverResource_driver_app/Complementary - Section 18_ Final CTA.png')` }}
    >
      {/* Subtle dark overlay for readability without hiding the image */}
      <div className="absolute inset-0 bg-[#0B1528]/40"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-white mb-6 font-heading tracking-tight leading-tight">
          Ready for your next step?
        </h2>
        <p className="text-[17px] text-white/90 font-sans mb-12">
          Download the Driver app and start your driver journey with Zoiko Rides.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="#" className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-[15px] font-semibold rounded-md text-white bg-[#2457ff] hover:bg-blue-700 transition-colors">
            Get the Driver app
          </Link>
          <Link href="#" className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3.5 border border-white/40 hover:border-white text-[15px] font-semibold rounded-md text-white bg-transparent hover:bg-white/5 transition-all">
            Explore Driver Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
