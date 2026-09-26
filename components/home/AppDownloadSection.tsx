import Image from "next/image";
import Link from "next/link";
import { AppStoreBadge, GooglePlayBadge } from "@/components/shared/StoreBadges";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AppDownloadSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-50">
          <div className="lg:shrink-0">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
              Get the app
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
              Continue right where you left off
            </h2>
            <p className="mt-4 max-w-lg text-brand-navy/60">
              Start your trip here on the website — your pickup and destination carry over
              automatically when you open the Zoiko app, where supported.
            </p>

            <div className="relative mt-8 h-[248px] w-full  overflow-hidden rounded-2xl">
              <Image src="/images/home/app-phone.png" alt="" fill className="object-cover" />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/download-app" className="inline-block">
                <AppStoreBadge />
              </Link>
              <Link href="/download-app" className="inline-block">
                <GooglePlayBadge />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:shrink-0 lg:justify-start">
            <div className="relative h-[280px] w-[280px] drop-shadow-2xl">
              <Image
                src="/images/home/qr-code.png"
                alt="Scan to download the Zoiko app"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
