import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    icon: "/images/where-we-ride-ride-locally/common-accommodations-icon.png",
    title: "Common accommodations",
    description: (
      <>
        Wheelchair-accessible vehicles, extra
        <br className="hidden lg:inline" /> space, ramps, and more—where
        available
        <br className="hidden lg:inline" /> in your area.
      </>
    ),
  },
  {
    icon: "/images/where-we-ride-ride-locally/assistive-devices-icon.png",
    title: "Assistive devices",
    description:
      "Tell us about service animals, mobility aids, or other equipment that travels with you.",
  },
  {
    icon: "/images/where-we-ride-ride-locally/communication-needs-icon.png",
    title: "Communication needs",
    description:
      "Let us know if you prefer text communication or have other communication preferences.",
  },
  {
    icon: "/images/where-we-ride-ride-locally/verified-drivers-icon.png",
    title: "Verified drivers",
    description: (
      <>
        All drivers complete background checks
        <br className="hidden lg:inline" /> and vehicle inspections before
        going live.
      </>
    ),
  },
  {
    icon: "/images/where-we-ride-ride-locally/in-ride-safety-icon.png",
    title: "In-ride safety",
    description:
      "Emergency SOS, trip tracking, ride history and more help keep you safe during your journey.",
  },
  {
    icon: "/images/where-we-ride-ride-locally/consistent-experience-icon.png",
    title: "Consistent experience",
    description: (
      <>
        Whether your driver is directly with us or
        <br className="hidden lg:inline" /> from a partner, you get the same
        safety
        <br className="hidden lg:inline" /> standards and support.
      </>
    ),
  },
];

export default function AccessibilityAssistanceSection() {
  return (
    <section className="order-9 hidden w-full bg-[#fbfcff] py-16 lg:order-6 lg:block lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-6 sm:px-10 lg:gap-8 lg:px-[140px]">
        <h2 className="w-full text-center font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
          Accessibility, assistance and Safety
        </h2>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative flex flex-col gap-[15px] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[rgba(37,99,235,0)] via-[#2563eb] to-[rgba(255,107,53,0)]" />
              <div className="flex size-11 items-center justify-center rounded-xl border border-[#2563eb]/20 bg-gradient-to-br from-[#2563eb]/15 to-[#2563eb]/5">
                <Image src={card.icon} alt="" width={28} height={28} unoptimized />
              </div>
              <h3 className="font-['Space_Grotesk'] text-[17.6px] font-semibold leading-[28.16px] text-[#1f2937]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
