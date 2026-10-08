import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="w-full border-b border-[#e5e7eb] bg-[#f3f4f6] px-6 py-16 lg:bg-white lg:px-[140px] lg:py-[70px]"
      style={{
        backgroundImage:
          "linear-gradient(135deg, #f3f4f6 0%, #ffffff 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex w-full max-w-[682px] flex-col items-start gap-6 lg:gap-[23px]">
          <span className="font-['Space_Grotesk'] text-sm font-semibold tracking-[1.4px] text-[#6b7280] uppercase lg:hidden">
            Careers
          </span>

          <h1 className="font-['Space_Grotesk'] text-[32px] leading-[35.2px] font-bold text-[#1f2937] lg:text-[48px] lg:leading-[52.8px]">
            Build the systems behind governed mobility.
          </h1>

          <p className="text-[17px] leading-[28.9px] text-[#111827]">
            Explore current, source-approved opportunities to work on the
            technology and operations behind Zoiko Rides. Job availability
            and employment details are published only from approved
            recruiting sources.
          </p>

          <div className="flex w-full flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto">
            <Link
              href="#open-roles"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563eb] px-12 py-[14px] text-center font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              View open roles
            </Link>
            <Link
              href="#explore-careers"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border-2 border-[#2563eb] px-12 py-[14px] text-center font-['Space_Grotesk'] text-base font-semibold text-[#2563eb] transition-colors hover:bg-[#2563eb]/5"
            >
              Explore careers
            </Link>
          </div>

          <div className="rounded-lg border border-[#e5e7eb] bg-white px-6 py-[13px] lg:hidden">
            <p className="text-[15.2px] leading-[24.32px] font-semibold text-[#2563eb]">
              3<span className="font-normal text-[#111827]"> current published roles</span>
            </p>
          </div>
        </div>

        <div className="relative hidden h-[447px] w-full max-w-[478px] shrink-0 overflow-hidden rounded-2xl lg:block">
          <Image
            src="/images/company-careers/hero-team.jpg"
            alt="Zoiko Rides team members collaborating"
            fill
            unoptimized
            className="object-cover"
            sizes="478px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
