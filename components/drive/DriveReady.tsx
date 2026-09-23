import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { PillButton } from "@/components/shared/SectionUI";

export default function DriveReady() {
  return (
    <section className="w-full bg-white px-5 pb-16 sm:px-8 sm:pb-20">
      <ScrollReveal className="relative mx-auto flex min-h-[260px] w-full max-w-[1160px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#0b1626] px-5 py-12 text-center">
        <img
          src="/images/drive/gradient-bg.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative flex flex-col items-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-5xl">
            Ready to start driving?
          </h2>
          <p className="mt-3 max-w-[520px] font-['Inter'] text-base leading-6 text-[#c3cde0]">
            See what&apos;s required for your market, then apply when you&apos;re
            ready.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <PillButton href="/start-driving">Start driving</PillButton>
            <PillButton href="/transport-partners" variant="outlineLight">
              Become a transport partner
            </PillButton>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
