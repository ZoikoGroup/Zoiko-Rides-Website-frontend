import { Headset, Scale, TriangleAlert, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow } from "@/components/shared/SectionUI";

const cards: { title: string; description: string; Icon: LucideIcon; highlight?: boolean }[] = [
  {
    title: "Active-trip safety",
    description:
      "Safety ingress is a priority path during any active trip — independent of general support.",
    Icon: TriangleAlert,
    highlight: true,
  },
  {
    title: "Driver support",
    description: "Non-emergency issues route through dedicated driver support.",
    Icon: Headset,
  },
  {
    title: "Review & appeals",
    description:
      "If your account is restricted, an approved appeal path is available.",
    Icon: Scale,
  },
];

export default function DriveSafety() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b1626] py-16 sm:py-20">
      <div className="absolute inset-0">
        <img
          src="/images/drive/gradient-bg.webp"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1626] via-[#0b1626]/85 to-[#0b1626]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1160px] flex-col gap-5 px-5 sm:px-8 xl:px-0">
        <ScrollReveal className="flex flex-col gap-3">
          <Eyebrow tone="dark">Built in, not bolted on</Eyebrow>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10">
            Safety, support &amp; appeals
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map(({ title, description, Icon, highlight }, index) => (
            <ScrollReveal key={title} delay={index * 0.1}>
              <div
                className={`flex h-full flex-col items-start gap-2 rounded-2xl border bg-[#172238]/90 p-5 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 ${
                  highlight
                    ? "border-[#f5a524]/40 hover:border-[#f5a524]/70"
                    : "border-[#1f2d45] hover:border-[#3a4d70]"
                }`}
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-[10px] ${
                    highlight ? "bg-[#f5a524]/15 text-[#f5a524]" : "bg-[#5aa9ff]/15 text-[#5aa9ff]"
                  }`}
                >
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <h3 className="pt-1.5 font-['Inter'] text-sm font-bold leading-6 text-white">
                  {title}
                </h3>
                <p className="font-['Inter'] text-xs leading-5 text-[#8a98b8]">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
