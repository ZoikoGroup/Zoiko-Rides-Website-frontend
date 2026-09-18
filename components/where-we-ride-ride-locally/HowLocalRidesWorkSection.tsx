import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const steps = [
  {
    photo: "/images/where-we-ride-ride-locally/choose-pickup-destination-photo.jpg",
    alt: "A driver greeting a passenger next to a car for pickup",
    number: 1,
    emoji: "📍",
    title: "Choose your pickup and destination",
    description:
      "Search for your exact pickup location and destination. We help you pin those places correctly.",
  },
  {
    photo: "/images/where-we-ride-ride-locally/review-ride-options-photo.jpg",
    alt: "A rider reviewing ride options and price on a phone",
    number: 2,
    emoji: "🚗",
    title: "Review ride options and price",
    description:
      "See all eligible ride types and get a signed price before you commit to anything.",
  },
  {
    photo: "/images/where-we-ride-ride-locally/confirm-request-assistance-photo.jpg",
    alt: "A rider confirming a ride and driver details on a phone",
    number: 3,
    emoji: "✓",
    title: "Confirm and request assistance",
    description:
      "Review the ride details, payment method, and request any accessibility assistance you need.",
  },
  {
    photo: "/images/where-we-ride-ride-locally/assigned-driver-tracking-photo.jpg",
    alt: "A rider tracking their assigned driver in real time on a phone",
    number: 4,
    emoji: "📍",
    title: "Assigned driver and real-time tracking",
    description:
      "Once a driver accepts, you'll see their location and real-time updates until pickup.",
  },
];

export default function HowLocalRidesWorkSection() {
  return (
    <section className="order-3 w-full bg-white py-16 lg:order-5 lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-6 sm:px-10 lg:gap-8 lg:px-[140px]">
        <h2 className="w-full text-left font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937] lg:text-center lg:text-[40px] lg:leading-[64px]">
          How local rides work
        </h2>

        {/* Mobile: numbered gradient badge + emoji, single column */}
        <div className="flex w-full flex-col gap-8 lg:hidden">
          {steps.map((step) => (
            <div
              key={step.title}
              className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6]"
            >
              <div className="h-1 bg-gradient-to-r from-[#2563eb] to-[#ff6b35]" />
              <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-6">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] shadow-[0px_4px_6px_rgba(37,99,235,0.2)]">
                    <span className="font-['Space_Grotesk'] text-2xl font-bold text-white">
                      {step.number}
                    </span>
                  </div>
                  <span className="text-2xl leading-none" aria-hidden>
                    {step.emoji}
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-['Space_Grotesk'] text-[18.4px] font-semibold leading-[29.44px] text-[#1f2937]">
                    {step.title}
                  </h3>
                  <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280]">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: photo cards, 2x2 grid */}
        <div className="hidden w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid">
          {steps.map((step) => (
            <div
              key={step.title}
              className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#fbfcff]"
            >
              <div className="h-[3px] bg-[#2563eb]" />
              <div className="flex flex-col gap-8 p-8 sm:p-12">
                <div className="relative h-[172px] w-full shrink-0 overflow-hidden rounded-xl shadow-[0px_4px_12px_rgba(37,99,235,0.2)]">
                  <Image
                    src={step.photo}
                    alt={step.alt}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-['Space_Grotesk'] text-[18.4px] font-semibold leading-[29.44px] text-[#1f2937]">
                    {step.title}
                  </h3>
                  <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280]">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
