import {
  BadgeCheck,
  CreditCard,
  GraduationCap,
  ShieldCheck,
  UserRound,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, Notice, SectionTitle } from "@/components/shared/SectionUI";

const requirements: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Identity",
    description: "Confirming who you are as part of a governed onboarding process.",
    Icon: UserRound,
  },
  {
    title: "License",
    description: "A valid license appropriate to your market and vehicle class.",
    Icon: CreditCard,
  },
  {
    title: "Verification / background",
    description: "Where applicable to your market's requirements.",
    Icon: ShieldCheck,
  },
  {
    title: "Training",
    description: "Any required onboarding education for your market.",
    Icon: GraduationCap,
  },
  {
    title: "Insurance / operator",
    description: "Coverage or operator relationship required to drive.",
    Icon: UserRoundCheck,
  },
  {
    title: "Account readiness",
    description: "All pieces confirmed before you're marked ready to drive.",
    Icon: BadgeCheck,
  },
];

export default function DriveRequirements() {
  return (
    <section id="requirements" className="w-full scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 px-5 sm:px-8 xl:px-0">
        <ScrollReveal className="flex max-w-[620px] flex-col gap-3">
          <Eyebrow>Before you apply</Eyebrow>
          <SectionTitle>Driver requirements</SectionTitle>
          <p className="font-['Inter'] text-base leading-7 text-[#4b505a]">
            Requirements vary by market, product and operating model —
            here&apos;s what they typically cover.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {requirements.map(({ title, description, Icon }, index) => (
            <ScrollReveal key={title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col gap-1.5 rounded-2xl border border-[#e8e4dc] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#9db2ff] hover:shadow-md">
                <span className="flex size-8 items-center justify-center rounded-[10px] bg-[#eef0f5] text-[#2457ff]">
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <h3 className="pt-1 font-['Inter'] text-sm font-bold leading-6 text-[#0f1a2e]">
                  {title}
                </h3>
                <p className="font-['Inter'] text-xs leading-5 text-[#4b505a]">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <Notice>
            Requirements shown reflect your selected market&apos;s current
            policy — select your market to see specifics before you apply.
          </Notice>
        </ScrollReveal>
      </div>
    </section>
  );
}
