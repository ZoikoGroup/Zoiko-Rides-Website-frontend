import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  DetailRows,
  Eyebrow,
  Notice,
  PillButton,
  RoundedImage,
  SectionTitle,
} from "@/components/shared/SectionUI";

export default function DriveEarnings() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="order-2 lg:order-1">
          <RoundedImage
            src="/images/drive/earnings.webp"
            alt="Driver checking the Zoiko Rides app in their car"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>Transparent by design</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle>Earnings &amp; payments</SectionTitle>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              Your actual trip earnings always come from the Driver Earnings
              Engine — never estimated on this page.
            </p>
          </div>

          <DetailRows
            rows={[
              ["Trip breakdown", "Available once signed in"],
              ["Statements", "Ledger-derived, authenticated"],
              ["Payout status", "Current settlement truth"],
              ["Tips / incentives", "Shown only where enabled"],
            ]}
          />

          <Notice>
            No earnings calculator or &quot;average income&quot; claim without an
            approved, current methodology. Your earned funds stay accessible
            independently of any unrelated app outage.
          </Notice>

          <PillButton href="/driver-resources-account" variant="outline">
            Driver sign in
          </PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
