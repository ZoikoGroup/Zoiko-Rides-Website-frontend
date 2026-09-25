import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AlreadyBookedBanner() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0C1424] p-8 shadow-xl sm:p-10 md:flex-row md:items-center">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                Already booked? Use your live ride details.
              </h3>
              <p className="max-w-2xl font-sans text-sm leading-relaxed text-slate-300">
                Driver, vehicle, ETA, contact and waiting-time information all live in
                your authenticated ride — not on this guide.
              </p>
            </div>

            <Link
              href="/ride"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 font-heading text-sm font-bold text-[#0C1424] transition hover:bg-slate-100"
            >
              Open ride details
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
