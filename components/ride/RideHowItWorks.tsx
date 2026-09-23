import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, SectionTitle } from "@/components/shared/SectionUI";

const steps = [
  {
    title: "Set your pickup and destination",
    description: "Manual entry or your current location.",
  },
  {
    title: "Review your ride options and price",
    description: "A current, signed quote for this trip.",
  },
  {
    title: "Add timing or assistance needs",
    description: "Now, scheduled, or assistance where applicable.",
  },
  {
    title: "Review and confirm",
    description: "Check details before your ride is booked.",
  },
  {
    title: "We find eligible supply",
    description: "Matching happens without exposing internals.",
  },
  {
    title: "Meet your driver",
    description: "Identity, vehicle, ETA and contact details.",
  },
  {
    title: "Ride with live trip and safety context",
    description: "Status, route and safety controls, live.",
  },
  {
    title: "Receive your trip record",
    description: "Receipt and support options after the ride.",
  },
  {
    title: "Manage upcoming and past rides",
    description: "Where released — your trips, in one place.",
  },
];

export default function RideHowItWorks() {
  return (
    <section id="how-it-works" className="w-full scroll-mt-24 bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 sm:px-8 xl:px-0">
        <ScrollReveal className="flex max-w-[620px] flex-col gap-3.5">
          <Eyebrow>The canonical journey</Eyebrow>
          <SectionTitle>How it works</SectionTitle>
          <p className="font-['Inter'] text-base leading-7 text-[#4b505a]">
            The public explanation of the full trip flow — internal dispatch
            and decision logic stay behind the scenes.
          </p>
        </ScrollReveal>

        <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <ScrollReveal key={step.title} delay={(index % 3) * 0.08}>
              <li className="flex h-full flex-col gap-1.5 rounded-2xl border border-[#e8e4dc] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#9db2ff] hover:shadow-md">
                <span className="flex size-7 items-center justify-center rounded-2xl bg-[#2457ff] font-['Space_Grotesk'] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="pt-1.5 font-['Inter'] text-sm font-bold leading-6 text-[#0f1a2e]">
                  {step.title}
                </h3>
                <p className="font-['Inter'] text-xs leading-5 text-[#4b505a]">
                  {step.description}
                </p>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
