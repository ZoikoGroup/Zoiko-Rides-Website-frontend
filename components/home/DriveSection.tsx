import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriveSection() {
  return (
    <section className="bg-[#eae8e3]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-10 lg:grid-cols-[0.85fr_1fr_0.85fr] lg:items-center lg:gap-12">
          <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden rounded-2xl bg-brand-navy/5">
            <Image src="/images/home/drive.png" alt="" fill className="object-cover" />
          </div>

          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-blue">
              Drive with Zoiko
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
              Drive on your schedule
            </h2>
            <p className="mt-4 max-w-md text-brand-navy/60">
              Go online whenever it works for you using the DriverX app. See your trip requests,
              route and fare before you accept.
            </p>

            <div className="mt-8 flex gap-10">
              <div>
                <p className="font-semibold text-brand-navy">Flexible</p>
                <p className="mt-1 text-sm text-brand-navy/60">Set your own hours</p>
              </div>
              <div>
                <p className="font-semibold text-brand-navy">In-app</p>
                <p className="mt-1 text-sm text-brand-navy/60">Trip details up front</p>
              </div>
            </div>

            <Link
              href="/drive"
              className="mt-8 inline-block rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
            >
              Learn about driving
            </Link>
          </div>

          <div className="w-full max-w-xs lg:justify-self-end">
            <div className="rounded-2xl bg-brand-navy p-5 text-white shadow-xl shadow-black/20">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/70">DriverX — online</p>
                <span className="flex h-5 w-9 items-center rounded-full bg-emerald-500 p-0.5">
                  <span className="h-4 w-4 rounded-full   bg-white" />
                </span>
              </div>
              <p className="mt-4 font-semibold text-white">Trip request</p>
              <p className="mt-1 text-sm text-white/60">
                Riverside Mall → Downtown Transit Center · 12min
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
