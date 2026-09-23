import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { PillButton } from "@/components/shared/SectionUI";

export default function DriveLocations() {
  return (
    <section className="w-full bg-white px-5 pt-16 sm:px-8 sm:pt-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1160px] flex-col items-start gap-5 rounded-[20px] border border-[#9db2ff] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eef0fd] text-[#2457ff]">
            <ShieldCheck className="size-5" strokeWidth={1.8} />
          </span>
          <div>
            <h2 className="font-['Space_Grotesk'] text-base font-bold leading-6 text-[#0f1a2e]">
              Where you can drive with Zoiko Rides
            </h2>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              Driving isn&apos;t open everywhere yet. Confirm current market
              availability before you start an application.
            </p>
          </div>
        </div>

        <PillButton href="/locations" className="w-full shrink-0 sm:w-auto">
          Check locations
        </PillButton>
      </ScrollReveal>
    </section>
  );
}
