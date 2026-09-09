import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function EarningsFinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#021B3D] py-14">
      {/* Background Image with Linear Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/earnings-and-payments/final-cta-bg.png"
          alt="Ready to start driving background"
          fill
          className="object-cover object-center "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#021B3D]/95 via-[#021B3D]/85 to-[#021B3D]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col items-center">
          <h2 className="text-3xl font-bold font-sans tracking-tight text-white sm:text-4xl lg:leading-[51px]">
            Ready to start driving with Zoiko Rides?
          </h2>
          <p className="mt-4 max-w-[600px] text-base font-normal font-sans leading-7 text-white/85">
            Understand how earnings work before you begin your application. Join thousands of
            drivers earning flexible income.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/drive"
              className="rounded-2xl bg-brand-blue px-8 py-3.5 text-base font-bold font-sans text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl"
            >
              Start Driving
            </Link>
            <Link
              href="/drive/partner-sign-in"
              className="rounded-2xl border-2 border-brand-blue bg-white px-8 py-3.5 text-base font-bold font-sans text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Driver Sign In
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
