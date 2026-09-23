import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, Notice, PillButton, RoundedImage, SectionTitle } from "@/components/shared/SectionUI";

export default function RideAirport() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="flex flex-col items-start gap-5">
          <Eyebrow>Airport rides</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle className="max-w-[470px]">
              Airport rides, planned around your trip.
            </SectionTitle>
            <p className="font-['Inter'] text-base leading-6 text-[#4b505a]">
              Plan airport pickup or drop-off with the relevant ride, pickup
              guidance, and trip information — where supported.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-gray-900/30 px-4 py-2 font-['Inter'] text-xs font-semibold leading-5 text-gray-900">
            <MapPin className="size-3.5" strokeWidth={1.8} />
            Terminal pickup → your destination
          </span>

          <Notice>
            Airport service varies by market and product configuration.
            Terminal instructions, waiting rules, prices and ETAs are confirmed
            in the approved flow — never guessed here.
          </Notice>

          <div className="flex flex-wrap gap-3 pt-3.5">
            <PillButton href="/airport-rides">Set up an airport ride</PillButton>
            <PillButton href="/airports-served" variant="outline">
              View airport details
            </PillButton>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <RoundedImage
            src="/images/ride/airport-ride.webp"
            alt="Travellers meeting their Zoiko Rides vehicle at the airport"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
