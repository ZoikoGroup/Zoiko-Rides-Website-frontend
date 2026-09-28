import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AccessibilitySection() {
  return (
    <section className="w-full py-20 px-6 bg-surface-muted/30">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl flex flex-col items-center gap-4">
          <h2 className="text-slate-900 text-3xl md:text-4xl font-bold font-['Space_Grotesk']">
            Accessibility & assistance
          </h2>
          <p className="text-slate-500 text-base font-['Inter']">
            We&apos;re committed to providing accessible airport transportation options.
          </p>
        </ScrollReveal>

        {/* Card Container */}
        <ScrollReveal className="w-full p-8 md:p-12 bg-white rounded-2xl border-2 border-brand-blue shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#2457FF]/50">
            
            {/* Column 1: Mobility Assistance */}
            <div className="flex flex-col items-center text-center px-4">
              <h3 className="text-slate-900 text-lg font-bold font-['Space_Grotesk'] mb-4">
                Mobility Assistance
              </h3>
              <p className="text-slate-500 text-base font-['Inter'] leading-relaxed mb-6">
                Accessible vehicles with wheelchair ramps <br className="hidden xl:inline" />
                and assistance available. Drivers trained in <br className="hidden xl:inline" />
                mobility support procedures.
              </p>
              <Link href="/accessibility" className="text-brand-blue text-base font-semibold font-['Inter'] hover:underline mt-auto inline-flex items-center gap-1">
                Request accessible vehicle
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            {/* Column 2: Service Animals */}
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
              <h3 className="text-slate-900 text-lg font-bold font-['Space_Grotesk'] mb-4">
                Service Animals
              </h3>
              <p className="text-slate-500 text-base font-['Inter'] leading-relaxed mb-6">
                Certified service animals always welcome. <br className="hidden xl:inline" />
                Let your driver know about your service <br className="hidden xl:inline" />
                animal when requesting a ride.
              </p>
              <Link href="/accessibility" className="text-brand-blue text-base font-semibold font-['Inter'] hover:underline mt-auto inline-flex items-center gap-1">
                Learn about service animals
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            {/* Column 3: Extra Assistance */}
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
              <h3 className="text-slate-900 text-lg font-bold font-['Space_Grotesk'] mb-4">
                Extra Assistance
              </h3>
              <p className="text-slate-500 text-base font-['Inter'] leading-relaxed mb-6">
                Need help with luggage or assistance with <br className="hidden xl:inline" />
                airport navigation? Contact our support <br className="hidden xl:inline" />
                team for specific requests.
              </p>
              <Link href="/rider-support" className="text-brand-blue text-base font-semibold font-['Inter'] hover:underline mt-auto inline-flex items-center gap-1">
                Contact support
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}