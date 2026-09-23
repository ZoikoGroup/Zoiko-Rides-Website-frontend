import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  CheckList,
  Eyebrow,
  PillButton,
  RoundedImage,
  SectionTitle,
} from "@/components/shared/SectionUI";

export default function DriveVehicles() {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="flex flex-col items-start gap-5">
          <Eyebrow>Vehicles</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle>What vehicle you&apos;ll need</SectionTitle>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              Vehicle eligibility varies by market, service and operating model.
            </p>
          </div>

          <CheckList
            items={[
              "Class, registration and inspection criteria set by market policy",
              "Insurance and age/capability requirements where they apply",
              "No vehicle of your own? A fleet or partner may be able to assign one",
            ]}
          />

          <div className="flex flex-wrap gap-3 pt-2.5">
            <PillButton href="/vehicle-requirements" variant="outline">
              Check requirements
            </PillButton>
            <PillButton href="/fleets-and-transport-partners" variant="outline">
              Explore fleets
            </PillButton>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <RoundedImage
            src="/images/drive/vehicles.webp"
            alt="Range of vehicles eligible to drive with Zoiko Rides"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
