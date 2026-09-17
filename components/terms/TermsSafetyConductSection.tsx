"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TermsSafetyConductSection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Safety, conduct &amp; support boundary
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 space-y-8 max-w-3xl">
          {/* Emergency */}
          <ScrollReveal delay={0.08}>
            <div className="flex flex-col items-start gap-2">
              <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                In an emergency
              </h3>
              <p className="text-sm text-gray-600 font-['Inter'] leading-6">
                The Terms may reference safety-related obligations, but emergencies are never handled through this page — always use Urgent Safety directly.
              </p>
              <div className="pt-1">
                <Link
                  href="/safety"
                  className="text-xs font-semibold text-blue-600 hover:underline font-['Inter'] inline-flex items-center gap-1"
                >
                  Go to Safety →
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Non-emergency support */}
          <ScrollReveal delay={0.16}>
            <div className="pt-8 border-t border-stone-200 flex flex-col items-start gap-2">
              <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                Non-emergency support
              </h3>
              <p className="text-sm text-gray-600 font-['Inter'] leading-6">
                Routine questions route to Help &amp; Support. The Terms don&apos;t create a specific response-time or escalation promise.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
