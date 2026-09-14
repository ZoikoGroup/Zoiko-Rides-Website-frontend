import Image from "next/image";
import Link from "next/link";

export default function DriveApplicationCTA() {
  return (
    <section 
      className="relative py-[88px] overflow-hidden"
      style={{ backgroundColor: "#091b3d" }}
    >
      {/* Background image with 20% opacity over the solid blue background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.2 }}
      >
        <Image 
          src="/images/zoikoRides-drive-application/final-cta.png" 
          alt="CTA Background" 
          fill 
          className="object-cover"
        />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-[40px] font-bold text-white mb-6 font-heading tracking-tight leading-tight">
          Ready to get started?
        </h2>
        <p className="text-[18px] text-white font-sans mb-12 w-full max-w-[1000px] mx-auto leading-relaxed md:whitespace-nowrap">
          Once you understand the requirements for your market, you can start your application. It only takes a few<br className="hidden md:block" />
          minutes to get through the first steps.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link href="#" className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-[#2563ff] hover:bg-blue-700 transition-colors min-w-[200px]">
            Start Application Now
          </Link>
          <Link href="#" className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 border-2 border-white hover:border-white/80 text-base font-semibold rounded-lg text-white bg-transparent hover:bg-white/10 transition-all min-w-[200px]">
            Review Requirements
          </Link>
        </div>
      </div>
    </section>
  );
}
