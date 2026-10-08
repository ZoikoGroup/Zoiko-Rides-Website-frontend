import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StillStuckCta() {
  return (
    <section
      id="still-stuck"
      className="w-full overflow-hidden bg-[#12131C] py-20 bg-cover bg-center bg-no-repeat scroll-mt-20"
      style={{
        backgroundImage: "url('/images/help-centre/Section - 13 STILL NEED A HAND.png')",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 sm:px-12 lg:flex-row lg:justify-between lg:px-16 xl:px-36">
        <ScrollReveal className="flex w-full max-w-[632px] flex-col gap-5 pt-[3px] lg:w-[632px]">
          <p className="text-xs font-bold uppercase leading-4 tracking-wide text-indigo-300 font-['Inter']">
            STILL STUCK?
          </p>
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold leading-10 text-white font-['Space_Grotesk'] sm:text-4xl">
              Still need a hand?
            </h2>
            <p className="max-w-[460px] text-base leading-6 text-[#B9BAC5] font-['Inter']">
              If you can&apos;t find the answer you need, continue to the
              {" "}<br className="hidden xl:inline" />
              appropriate support option below.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-4 pt-4">
            <Link
              href="/contact"
              className="rounded-[999px] bg-blue-600 px-7 py-3.5 text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Contact support
            </Link>
            <Link
            href="#"
              className="rounded-[999px] border border-white/40 px-6 py-3 text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-white/10"
            >
              Business sign in
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.15}
          className="h-72 w-full max-w-[480px] shrink-0 overflow-hidden rounded-2xl bg-white sm:h-96 lg:h-96 lg:w-[480px]"
        >
          <img
            src="/images/help-centre/Support agent assisting a customer over a headset.png"
            alt="Zoiko support specialist ready to help"
            className="h-full w-full object-cover"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

export default StillStuckCta;
