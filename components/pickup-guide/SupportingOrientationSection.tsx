import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function SupportingOrientationSection() {
  return (
    <section className="bg-[#F8F9FA] py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Map Illustration Left */}
          <ScrollReveal className="flex justify-center lg:col-span-5">
            <div className="relative overflow-hidden  p-3  sm:p-4">
              <Image
                src="/images/pickup-guide/Background+Border.png"
                alt="Supplementary airport orientation map"
                width={442}
                height={280}
                className="h-auto w-full max-w-[442px] rounded-xl object-contain"
              />
            </div>
          </ScrollReveal>

          {/* Text Content Right */}
          <ScrollReveal delay={0.15} className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
              SUPPORTING ORIENTATION
            </span>

            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              A map helps — it&apos;s never the only guide
            </h2>

            <p className="max-w-xl font-sans text-base leading-relaxed text-slate-600">
              The numbered steps above are complete on their own. This diagram is
              optional and supplementary.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
