import Link from "next/link";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, PillButton } from "@/components/shared/SectionUI";

export default function DriveHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b1626] py-14 sm:py-16">
      <img
        src="/images/drive/hero-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[460px_1fr] lg:gap-16 xl:gap-36 xl:px-0">
        <ScrollReveal className="flex flex-col items-start gap-3.5">
          <Eyebrow tone="accent">Drive with Zoiko Rides</Eyebrow>

          <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl sm:leading-[52px]">
            Drive with Zoiko
            <br />
            Rides
          </h1>

          <div className="h-1 w-24 bg-[#f5a524]" />

          <p className="max-w-96 font-['Inter'] text-base leading-7 text-[#c3cde0]">
            Start driving where it&apos;s available, see what&apos;s actually
            required before you apply, and understand how earnings and payouts
            work — no guesswork, no inflated promises.
          </p>

          <div className="flex flex-wrap gap-3.5 pb-2 pt-3.5">
            <PillButton href="/start-driving">Start driving</PillButton>
            <PillButton href="/driver-requirements" variant="outlineLight">
              See requirements
            </PillButton>
          </div>

          <div className="flex w-full items-start gap-2.5 border-t border-[#1f2d45] pt-4">
            <Info className="mt-1 size-3.5 shrink-0 text-[#8e9bb5]" strokeWidth={1.8} />
            <p className="font-['Inter'] text-base leading-6 text-[#8e9bb5]">
              Eligibility, vehicle criteria and earnings mechanics vary by
              market and operating model. Already driving?{" "}
              <Link
                href="/driver-resources-account"
                className="font-semibold text-[#8ec5ff] hover:underline"
              >
                Driver sign in
              </Link>
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="overflow-hidden rounded-[20px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <img
              src="/images/drive/hero-driver.webp"
              alt="Zoiko Rides driver standing beside their car"
              className="aspect-[552/396] h-auto w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
