import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  Chip,
  Eyebrow,
  PillButton,
  RoundedImage,
  SectionTitle,
} from "@/components/shared/SectionUI";

const capabilities = [
  "Drivers & vehicles",
  "Assignments & shifts",
  "Compliance & settlement",
  "API / integration",
];

export default function DriveFleets() {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="flex flex-col items-start gap-5">
          <Eyebrow>Operate with Zoiko Rides</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle className="max-w-[460px]">
              Fleets &amp; transport partners
            </SectionTitle>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              For fleet owners, transport operators and integration partners
              looking to operate at scale.
            </p>
          </div>

          <div className="flex max-w-[480px] flex-wrap gap-2">
            {capabilities.map((capability) => (
              <Chip key={capability}>{capability}</Chip>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2.5">
            <PillButton href="/transport-partners">Become a transport partner</PillButton>
            <PillButton href="/fleet-and-partner-support" variant="outline">
              Partner sign in
            </PillButton>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <RoundedImage
            src="/images/drive/fleets.webp"
            alt="Fleet operator reviewing vehicle assignments on a tablet"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
