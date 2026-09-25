import Image from "next/image";
import { Check, HelpCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ACCESSIBILITY_ITEMS = [
  {
    icon: Check,
    iconColor: "text-emerald-600 bg-emerald-50",
    title: "Step-free route",
    description: "Confirmed for this pickup point, where source-verified.",
    status: "confirmed",
  },
  {
    icon: HelpCircle,
    iconColor: "text-slate-500 bg-slate-100",
    title: "Accessible vehicle staging",
    description: "Not yet independently verified for this terminal.",
    status: "unverified",
  },
  {
    icon: Check,
    iconColor: "text-emerald-600 bg-emerald-50",
    title: "Assistance point",
    description: "Shown only when a source confirms an assistance location.",
    status: "confirmed",
  },
];

export function AccessibilitySection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            ACCESSIBILITY
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Independently confirmed, not assumed.
          </h2>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Verification Checklist */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col">
                {ACCESSIBILITY_ITEMS.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`flex items-start gap-4 py-4 sm:py-5 ${
                        index > 0 ? "border-t border-slate-100" : ""
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${item.iconColor}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <h3 className="font-heading text-sm font-bold text-gray-900 sm:text-base">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs text-slate-500 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Photo */}
          <ScrollReveal delay={0.2} className="flex justify-center lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/images/pickup-guide/Rectangle 14.png"
                alt="Traveler with luggage coordinating pickup with vehicle"
                width={494}
                height={273}
                className="h-auto w-full max-w-[494px] rounded-2xl object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
