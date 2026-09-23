import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AppStoreBadge, GooglePlayBadge } from "@/components/shared/StoreBadges";
import { Eyebrow } from "@/components/shared/SectionUI";

export default function RideApp() {
  return (
    <section className="w-full overflow-hidden bg-[#0d1321] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 xl:px-0">
        <ScrollReveal className="flex flex-col items-start">
          <Eyebrow tone="accent">Continue on mobile</Eyebrow>

          <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-[44px]">
            Take your ride with you.
          </h2>

          <p className="mt-3 max-w-[440px] font-['Inter'] text-base leading-6 text-[#b4bccb]">
            Continue your Zoiko Rides journey in the app, where supported —
            your trip picks up right where you left off.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/download-app" aria-label="Download on the App Store">
              <AppStoreBadge variant="outline" />
            </Link>
            <Link href="/download-app" aria-label="Get it on Google Play">
              <GooglePlayBadge variant="outline" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/download-app"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-7 py-3.5 font-['Inter'] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#0d1321]"
            >
              Download the app
            </Link>
            <Link
              href="/get-a-ride"
              className="group inline-flex items-center gap-1 font-['Inter'] text-sm font-semibold text-[#8ab4ff] transition-colors duration-200 hover:text-white"
            >
              Continue on web
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-7 flex items-start gap-2">
            <Info className="mt-0.5 size-3.5 shrink-0 text-[#8e97a8]" strokeWidth={1.8} />
            <p className="max-w-[440px] font-['Inter'] text-xs leading-5 text-[#8e97a8]">
              The web experience stays fully usable — the app is a continuation
              option, not a requirement. On an unsupported device, you&apos;ll
              get an approved web or instruction fallback instead.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[530px] overflow-hidden rounded-[20px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <img
              src="/images/ride/mobile-app.webp"
              alt="Rider checking their trip on a phone"
              className="aspect-[53/40] h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
