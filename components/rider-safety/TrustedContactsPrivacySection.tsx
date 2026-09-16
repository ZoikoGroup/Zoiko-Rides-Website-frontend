"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface PrivacyPoint {
  type: "check" | "cross";
  text: string;
}

const points: PrivacyPoint[] = [
  {
    type: "check",
    text: "Sharing starts and ends on terms set in the live product",
  },
  {
    type: "check",
    text: "Scope is limited to what policy and consent authorize",
  },
  {
    type: "cross",
    text: "Never continuous or unrestricted location tracking",
  },
  {
    type: "cross",
    text: "Never broad access to your full ride history",
  },
  {
    type: "cross",
    text: "Organization duty-of-care never implies employer surveillance",
  },
];

export default function TrustedContactsPrivacySection() {
  return (
    <section className="w-full bg-slate-50 py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Column: Image */}
          <div className="relative h-[340px] sm:h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/rider-safety/Sharing trip status with a trusted contact.png"
              alt="Sharing trip status with a trusted contact"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Right Column: Text & List */}
          <div className="flex flex-col items-start gap-4">
            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
              TRUSTED CONTACTS &amp; PRIVACY
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Scoped sharing, never surveillance
            </h2>

            <p className="font-sans text-base font-normal leading-7 text-slate-600">
              Only what&apos;s actually authorized by product and privacy policy is described here — nothing invented.
            </p>

            <div className="mt-2 flex flex-col gap-3">
              {points.map((pt, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center font-bold text-sm ${
                      pt.type === "check"
                        ? "text-emerald-600"
                        : "text-red-600"
                    }`}
                  >
                    {pt.type === "check" ? "✓" : "✕"}
                  </span>
                  <span className="font-sans text-sm font-normal text-slate-700">
                    {pt.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
