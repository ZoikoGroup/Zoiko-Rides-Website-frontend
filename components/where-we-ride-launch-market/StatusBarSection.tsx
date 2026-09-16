import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATS = [
  {
    icon: "/images/where-we-ride-launch-market/image 22.png",
    label: "Market Status",
    value: "Generally Available",
  },
  {
    icon: "/images/where-we-ride-launch-market/image 21.png",
    label: "Effective Date",
    value: "Jan 15, 2024",
  },
  {
    icon: "/images/where-we-ride-launch-market/image 20.png",
    label: "Last Reviewed",
    value: "Sep 10, 2026",
  },
  {
    icon: "/images/where-we-ride-launch-market/image 19.png",
    label: "Availability",
    value: "All Zones",
  },
];

export function StatusBarSection() {
  return (
    <section className="border-b border-t border-brand-navy/10 bg-white/10">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <ScrollReveal className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map(({ icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-brand-navy/10 bg-white p-6"
            >
              <div className="shrink-0">
                <Image src={icon} alt="" width={24} height={24} />
              </div>
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wide text-brand-navy/40">
                  {label}
                </p>
                <p className="mt-0.5 text-lg text-brand-navy">{value}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
