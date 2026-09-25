import { Check, AlertCircle, HelpCircle, RefreshCw, Compass, Diameter, CircleAlert, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATUS_ITEMS = [
  {
    title: "Supported market",
    description:
      "Products shown as above, sourced from the authoritative registry.",
    iconBg: "bg-green-100 text-emerald-600",
    Icon: Check,
  },
  {
    title: "Unsupported market",
    description:
      "No product grid shown — check Locations or search manually instead.",
    iconBg: "bg-orange-100 text-yellow-800",
    Icon: Diameter,
  },
  {
    title: "Unknown market",
    description:
      "We never guess from IP alone — manual search or waitlist where approved.",
    iconBg: "bg-orange-100 text-yellow-800",
    Icon: CircleAlert,
  },
  {
    title: "Source degraded",
    description:
      "A neutral retry state — never a stale marketing fallback shown as current.",
    iconBg: "bg-orange-100 text-yellow-800",
    Icon: Clock,
  },
];

export function MarketStatusSection() {
  return (
    <section className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-2 pb-10">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-500">
            GOOD TO KNOW
          </span>
          <h2 className="font-heading text-3xl font-bold text-zinc-900 sm:text-4xl">
            If this market isn&apos;t yours
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATUS_ITEMS.map((item, idx) => (
            <ScrollReveal
              key={item.title}
              delay={idx * 0.08}
              className="flex flex-col gap-3 rounded-2xl bg-white p-5 outline outline-1 outline-stone-200"
            >
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
              >
                <item.Icon className="size-4" />
              </div>

              <h3 className="font-heading text-sm font-bold text-zinc-900">
                {item.title}
              </h3>

              <p className="font-sans text-xs leading-relaxed text-zinc-600">
                {item.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
