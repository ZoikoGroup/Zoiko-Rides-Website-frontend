import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function FinalCtaSection() {
  return (
    <section className="order-11 w-full bg-[#f3f4f6] py-8 lg:order-8 lg:bg-white lg:py-16">
      {/* Mobile: plain light card, no photo */}
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10 lg:hidden">
        <div className="flex w-full max-w-[600px] flex-col items-center gap-6 text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1f2937]">
            Ready to ride?
          </h2>
          <p className="font-['Inter'] text-[17px] leading-[27.2px] text-[#111827]">
            Start your local journey now or check coverage first to make
            sure your pickup and destination are in a published service
            area.
          </p>
          <div className="flex w-full flex-col items-center gap-6">
            <Link
              href="/get-a-ride"
              className="text-center min-h-11 w-full rounded-lg bg-[#2563eb] p-6 font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Start a local ride
            </Link>
            <Link
              href="#coverage-checker"
              className="text-center min-h-11 w-full rounded-lg border-2 border-[#2563eb] p-6 font-['Space_Grotesk'] text-base font-semibold text-[#2563eb] transition-colors hover:bg-[#2563eb]/5"
            >
              Check coverage
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Desktop: dark photo card */}
      <ScrollReveal className="mx-auto hidden w-full max-w-[1440px] flex-col items-center px-[140px] lg:flex">
        <div className="relative flex w-full max-w-[1160px] flex-col items-center overflow-hidden rounded-[24px] px-[140px] py-[70px] text-center">
          <div className="absolute inset-0 bg-[#12131c]" />
          <Image
            src="/images/where-we-ride-ride-locally/final-cta-background-photo.jpg"
            alt=""
            fill
            className="absolute inset-0 object-cover opacity-20"
            unoptimized
          />

          <div className="relative flex w-full max-w-[600px] flex-col items-center gap-8">
            <h2 className="font-['Space_Grotesk'] text-[40px] font-bold leading-[48px] text-white">
              Ready to ride?
            </h2>
            <p className="font-['Inter'] text-xl leading-[28px] text-[#dbeafe]">
              Start your local journey now or check coverage first to make
              sure your pickup and destination are in a published service
              area.
            </p>

            <div className="flex w-full flex-wrap items-start justify-center gap-4 pt-1">
              <Link
                href="/get-a-ride"
                className="text-center min-w-[200px] rounded-lg bg-[#2563ff] px-8 py-[19px] font-['Inter'] text-lg font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Start a local ride
              </Link>
              <Link
                href="#coverage-checker"
                className="text-center min-w-[200px] rounded-lg border-2 border-white px-8 py-[13px] font-['Inter'] text-lg font-semibold text-white transition-colors hover:bg-white/10"
              >
                Check coverage
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
