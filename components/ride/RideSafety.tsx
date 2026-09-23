import Link from "next/link";
import { LifeBuoy, ShieldCheck, TriangleAlert, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow } from "@/components/shared/SectionUI";

type Card = {
  title: string;
  description: string;
  Icon: LucideIcon;
  highlight?: boolean;
  link?: { label: string; href: string };
};

const cards: Card[] = [
  {
    title: "Active-trip emergency",
    description:
      "SOS controls live inside the active-trip experience — the canonical priority path, distinct from general Help.",
    Icon: TriangleAlert,
    highlight: true,
    link: { label: "Open Safety →", href: "/safety" },
  },
  {
    title: "Identity & verification",
    description:
      "Driver and rider trust context is built into the journey, not left to chance.",
    Icon: ShieldCheck,
  },
  {
    title: "Non-emergency support",
    description:
      "Rider Support handles everyday issues — kept clearly distinct from urgent safety.",
    Icon: LifeBuoy,
    link: { label: "Rider Support →", href: "/rider-support" },
  },
];

export default function RideSafety() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b1626] py-16 sm:py-20">
      <div className="absolute inset-0">
        <img
          src="/images/ride/gradient-bg.webp"
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1626] via-[#0b1626]/85 to-[#0b1626]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1160px] flex-col gap-3 px-5 sm:px-8 xl:px-0">
        <ScrollReveal className="flex flex-col gap-3">
          <Eyebrow tone="dark">Built in, not bolted on</Eyebrow>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10">
            Safety &amp; trust
          </h2>
        </ScrollReveal>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map(({ title, description, Icon, highlight, link }, index) => (
            <ScrollReveal key={title} delay={index * 0.1}>
              <div
                className={`flex h-full flex-col items-start gap-2 rounded-2xl border bg-[#172238]/90 p-5 pb-6 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 ${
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
                <p className="font-['Inter'] text-xs leading-5 text-[#8a98b8]">
                  {description}
                </p>
                {link && (
                  <Link
                    href={link.href}
                    className="mt-auto pt-1 font-['Inter'] text-xs font-bold leading-5 text-[#8ec5ff] hover:underline"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
