import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const WAYFINDING_STEPS = [
  "Refresh",
  "Recheck context",
  "Review text steps",
  "Check for changes",
  "Support",
];

const DRIVER_STEPS = ["Open ride details", "Driver & support flow"];

export function TwoProblemsSection() {
  return (
    <section className="bg-[#F8F9FA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            IF SOMETHING&apos;S UNCLEAR
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Two different problems, two different paths.
          </h2>
          <p className="mt-2 max-w-xl font-sans text-base text-slate-600">
            We keep &quot;I can&apos;t find the pickup point&quot; separate from
            &quot;I can&apos;t find my driver&quot; — they&apos;re solved differently.
          </p>
        </ScrollReveal>

        {/* 2 Pathway Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Can't find pickup point */}
          <ScrollReveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-lg font-bold text-gray-900">
                  Can&apos;t find the pickup point?
                </h3>
                <p className="font-sans text-sm text-slate-600">
                  Work through this in order — most issues resolve at the
                  context-check step.
                </p>

                {/* Steps Chain */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {WAYFINDING_STEPS.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 font-sans text-xs font-semibold text-slate-700">
                        {step}
                      </span>
                      {idx < WAYFINDING_STEPS.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-gray-900 px-6 py-2.5 font-sans text-sm font-bold text-gray-900 transition hover:bg-gray-900 hover:text-white"
                >
                  Contact support
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Can't find driver */}
          <ScrollReveal delay={0.2}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-lg font-bold text-gray-900">
                  Can&apos;t find your driver?
                </h3>
                <p className="font-sans text-sm text-slate-600">
                  This is a live-ride issue, not a wayfinding one — handled in your
                  authenticated ride flow.
                </p>

                {/* Steps Chain */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {DRIVER_STEPS.map((step, idx) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 font-sans text-xs font-semibold text-slate-700">
                        {step}
                      </span>
                      {idx < DRIVER_STEPS.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href="/ride"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 font-sans text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Open ride details
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Urgent Safety Notice Footnote */}
        <ScrollReveal delay={0.3} className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-slate-600">
            <span className="h-2 w-2 rounded-xs bg-orange-400" />
            <span>Urgent safety concern?</span>
            <Link
              href="/rider-safety"
              className="font-heading font-semibold text-rose-600 hover:underline"
            >
              Go directly to Rider Safety / SOS
            </Link>
            <span>— skip these steps.</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
