import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PaymentsHero() {
  return (
    <section className="w-full bg-zinc-900 py-16 px-6 md:px-12 xl:px-0">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-start gap-8 lg:h-[460px] lg:flex-row lg:items-center lg:justify-between">
        <ScrollReveal className="flex w-full max-w-[500px] shrink-0 flex-col items-start gap-4 pt-[2.5px]">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-indigo-300 font-['Inter']">
            Payments &amp; Pricing
          </p>
          <h1 className="text-4xl font-bold leading-[55px] text-white font-['Space_Grotesk'] sm:text-5xl">
            Understand your
            <br />
            payment. Fix issues.
            <br />
            Keep riding
          </h1>
          <p className="text-lg font-normal leading-7 text-[#B7B9C8] font-['Inter']">
            Payment methods, ride charges, refunds, receipts and
            <br className="hidden lg:inline" /> payment problems — all in one
            place.
          </p>
          <div className="flex flex-col items-start pt-3.5">
            <Link
              href="#support-form"
              className="rounded-[100px] bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Get payment help
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.15}
          className="w-full max-w-[555px] lg:w-[555px] h-[300px] sm:h-[400px] lg:h-[460px] shrink-0 overflow-hidden rounded-3xl shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.50)]"
        >
          <img
            src="/images/where-we-ride-airports/bh.png"
            alt="Understand your payment. Fix issues. Keep riding"
            className="h-full w-full object-cover"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
