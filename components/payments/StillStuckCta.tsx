import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StillStuckCta() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 xl:px-0">
      <ScrollReveal className="mx-auto flex w-full max-w-[1152px] flex-col items-center rounded-3xl bg-zinc-900 px-6 py-14 md:px-24 lg:px-36">
        <p className="text-xs font-bold uppercase leading-5 tracking-wide text-indigo-300 font-['Inter']">
          Still stuck?
        </p>
        <div className="flex flex-col items-center gap-3 pt-5">
          <h2 className="text-center text-3xl font-bold leading-10 text-white font-['Space_Grotesk'] sm:text-4xl">
            Still not seeing what you need?
          </h2>
          <p className="max-w-[568px] text-center text-base font-normal leading-6 text-neutral-300 font-['Inter']">
            Tell us what happened and our support team can help you sort it out.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-3.5 pt-5 sm:flex-row">
          <Link
            href="#support-form"
            className="flex h-14 items-center rounded-[100px] bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] transition-colors hover:bg-blue-700"
          >
            Contact support
          </Link>
          <Link
            href="/ride-help"
            className="flex h-14 items-center rounded-[100px] px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] outline outline-1 outline-offset-[-1px] outline-white/30 transition-colors hover:bg-white/10"
          >
            Visit Help Centre
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
