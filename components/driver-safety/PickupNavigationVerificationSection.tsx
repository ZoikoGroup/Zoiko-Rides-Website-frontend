"use client";

import Image from "next/image";
import { Clock, CircleCheck, TriangleAlert } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const principles = [
  {
    title: "Safe handoff to navigation",
    description:
      "Current pickup state hands off to the approved navigation experience — it isn't the Safety Case source of truth.",
    icon: CircleCheck,
  },
  {
    title: "Clear waiting & arrival state",
    description:
      "Only approved rider-assistance context is shown — never a diagnosis or unrelated profile data.",
    icon: Clock,
  },
  {
    title: "Source-approved verification only",
    description:
      "No invented PIN, photo, ID or universal verification rule — only what the current source authority supports.",
    icon: CircleCheck,
  },
  {
    title: "Urgent vs. non-emergency, kept separate",
    description:
      "A pre-pickup concern is routed to Safety/SOS or non-emergency support — never blended, and a trip is never forced to start to protect a metric.",
    icon: TriangleAlert,
  },
];

export default function PickupNavigationVerificationSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:px-16">
        {/* Left Image */}
        <div className="relative h-[360px] w-full max-w-[500px] flex-shrink-0 overflow-hidden rounded-[20px] shadow-xl sm:h-[420px]">
          <Image
            src="/images/driver-safety/Driver using a navigation app on a phone mounted inside the car.png"
            alt="Driver navigation and pickup verification"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 500px"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-1 flex-col items-start gap-6 max-w-[660px]">
          <div className="flex flex-col items-start gap-2.5">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
              Pickup Safety
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Pickup, navigation &amp; rider verification
            </h2>
          </div>

          <div className="mt-2 space-y-5">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-blue-600">
                    <Icon className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-['Space_Grotesk'] text-base font-bold text-zinc-900">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
