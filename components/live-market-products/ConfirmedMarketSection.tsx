import Link from "next/link";
import { MapPin, Info, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ConfirmedMarketSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] bg-stone-100 p-6 sm:p-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-blue-600">
                <Shield className="size-5" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-heading text-xl font-bold text-zinc-900">
                  Rides in Riverside Metro
                </h2>
                <p className="font-sans text-xs text-zinc-600 sm:text-sm">
                  This is your confirmed supported market. Product families below are
                  enabled specifically for it.
                </p>
              </div>
            </div>

            <Link
              href="/locations"
              className="inline-flex shrink-0 items-center justify-center rounded-full outline outline-1 outline-zinc-900 px-6 py-3.5 font-sans text-base font-bold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
            >
              Where we ride →
            </Link>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <Info className="size-3.5 shrink-0 text-zinc-500" />
            <p className="font-sans text-xs text-zinc-500">
              A market switcher appears once more public markets are live — we never
              infer your market from IP address alone.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
