import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AirportsHero() {
  return (
    <section className="relative w-full min-h-[480px] lg:min-h-[500px] px-6 lg:px-20 xl:px-36 flex items-center overflow-hidden">
      {/* Background Image - ju.png */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/where-we-ride-airports/ju.png")' }}
      ></div>

      {/* Lighter black shade gradient overlay matching Figma */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.12) 70%, rgba(0,0,0,0.0) 100%)",
        }}
      ></div>

      <div className="relative z-20 w-full max-w-[1440px] mx-auto py-20 lg:py-24">
        <ScrollReveal>
          <div className="flex flex-col gap-5">
            <h1 className="text-white text-[44px] md:text-[52px] lg:text-[56px] font-bold font-['Space_Grotesk'] leading-[1.1] whitespace-nowrap">
              Airport rides, with<br />
              clear guidance<br />
              before you travel.
            </h1>
            <p className="text-white/90 text-sm md:text-[15px] font-normal font-['Inter'] leading-7 max-w-[530px]">
              Where supported, review pickup or drop-off guidance, scheduling<br />
              options, flight-context information, accessibility support, and<br />
              airport-specific conditions before continuing.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#search"
                className="px-7 py-3.5 bg-[#4A5FD9] hover:bg-[#3b4ec2] transition-colors rounded-xl text-white text-sm font-semibold font-['Space_Grotesk'] text-center shadow-sm"
              >
                Find an airport
              </Link>
              <Link
                href="#published"
                className="px-7 py-3 bg-transparent border-2 border-white hover:bg-white/10 transition-colors rounded-xl text-white text-sm font-semibold font-['Space_Grotesk'] text-center"
              >
                Browse airports
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}