"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Settings2 } from "lucide-react";

export function CookiesManageChoicesSection() {
  return (
    <section id="manage-choices" className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Cookie settings
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Manage your choices
            </h2>
          </div>
        </ScrollReveal>

        {/* Alert Card */}
        <ScrollReveal delay={0.1}>
          <div className="mt-6 max-w-3xl rounded-2xl bg-indigo-50/80 border border-indigo-100 p-5 flex items-start gap-4">
            <div className="size-5 rounded-md bg-blue-600/10 flex items-center justify-center shrink-0 mt-0.5 text-blue-800">
              <Settings2 className="size-3.5" />
              
            </div>
            <p className="text-sm font-['Inter'] leading-6 text-gray-600">
              <strong className="font-bold text-zinc-900">
                Cookie settings is the single place to manage your preferences.
              </strong>{" "}
              We don&apos;t duplicate toggles on this page — one control surface, so your choices stay consistent everywhere.
            </p>
          </div>
        </ScrollReveal>

        {/* Action Button */}
        <ScrollReveal delay={0.15}>
          <div className="mt-6">
            <Link
              href="/cookie-settings"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors font-['Inter']"
            >
              Open Cookie settings
            </Link>
          </div>
        </ScrollReveal>

        {/* Browser & Device Controls Info */}
        <ScrollReveal delay={0.2}>
          <div className="mt-10 max-w-3xl">
            <h3 className="text-base font-bold text-zinc-900 font-['Space_Grotesk'] leading-6">
              Browser &amp; device controls
            </h3>
            <p className="mt-2 text-sm text-gray-600 font-['Inter'] leading-6">
              Most browsers and devices also let you block or delete cookies directly. Behavior varies by browser and device, so we only describe it here where it&apos;s been verified. Deleting cookies is not the same as withdrawing consent — your recorded preference in Cookie settings is what actually governs future use.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
