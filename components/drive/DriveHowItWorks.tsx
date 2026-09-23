import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, SectionTitle } from "@/components/shared/SectionUI";

const steps = [
  { title: "Go online", description: "Set yourself as available when you're ready to drive." },
  { title: "Receive an offer", description: "A new ride offer appears when one's eligible for you." },
  { title: "Pickup", description: "Head to the rider's location to begin the trip." },
  { title: "Trip in progress", description: "Live trip context and safety controls stay with you." },
  { title: "Completion", description: "The trip ends and its record is created." },
  { title: "Earnings posted", description: "Trip earnings become available in your account." },
];

export default function DriveHowItWorks() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 sm:px-8 xl:px-0">
        <ScrollReveal className="flex max-w-[620px] flex-col gap-3">
          <Eyebrow>The driving cycle</Eyebrow>
          <SectionTitle>How driving works</SectionTitle>
          <p className="font-['Inter'] text-base leading-7 text-[#4b505a]">
            From going online to getting paid — the public explanation of the
            cycle.
          </p>
        </ScrollReveal>

        <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <ScrollReveal key={step.title} delay={(index % 3) * 0.08}>
              <li className="flex h-full flex-col gap-1.5 rounded-2xl bg-[#f4f4f2] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="flex size-6 items-center justify-center rounded-xl bg-[#2457ff] font-['Space_Grotesk'] text-xs font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="pt-1 font-['Inter'] text-sm font-bold leading-6 text-[#0f1a2e]">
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
