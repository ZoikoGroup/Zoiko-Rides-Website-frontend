import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Chip, Eyebrow, PillButton, RoundedImage, SectionTitle } from "@/components/shared/SectionUI";

const needs = ["Wheelchair access", "Service animal", "Communication preference"];

export default function RideAccessibility() {
  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="order-2 lg:order-1">
          <RoundedImage
            src="/images/ride/accessibility-fleet.webp"
            alt="Zoiko Rides fleet including a wheelchair-accessible vehicle"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>First-class, not an afterthought</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle>Accessibility &amp; assistance</SectionTitle>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              Assistance requirements are visible during planning and review —
              set them per booking, or save them to your profile once and reuse
              them every time.
            </p>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              Requirements are capability-based: what you actually need,
              matched against real vehicle and driver capability — never a
              single &quot;accessible&quot; checkbox.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {needs.map((need) => (
              <Chip key={need} tone="outline">
                {need}
              </Chip>
            ))}
          </div>

          <PillButton href="/accessibility">Explore accessibility</PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
