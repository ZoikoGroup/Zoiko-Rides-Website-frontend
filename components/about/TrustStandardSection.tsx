import Link from "next/link";
import { Lock, Monitor, Shield, Accessibility as AccessibilityIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { IconBadge, SectionIntro } from "./shared";

const PILLARS = [
  {
    Icon: Shield,
    title: "Safety",
    description:
      "Safety is an operating discipline, not a slogan. We publish only safety capabilities that are live, market-appropriate and verified — identity, trip, support, incident and audit controls before, during and after a ride.",
    linkLabel: "Explore safety",
    href: "/safety",
  },
  {
    Icon: AccessibilityIcon,
    title: "Accessibility",
    description:
      "Mobility should work for more people, not only an assumed average rider. We treat accessible product eligibility, rider needs and digital accessibility as product requirements — shown only where genuinely supported.",
    linkLabel: "Explore accessibility",
    href: "/accessibility",
  },
  {
    Icon: Lock,
    title: "Privacy & data",
    description:
      "Data is used for defined service, safety, support, security, payment and legal purposes. We minimize unnecessary data and control access — the full legal basis, retention and rights sit in the Privacy Notice.",
    linkLabel: "View privacy notice",
    href: "/privacy-policy",
  },
  {
    Icon: Monitor,
    title: "Automated decisions",
    description:
      "Technology helps match and operate journeys, but consequential automated decisions are designed to remain explainable, auditable and subject to human governance where policy or law requires it.",
  },
];

export function TrustStandardSection() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro eyebrow="Trust" heading="Safety, accessibility and privacy" tone="dark" />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="h-full rounded-2xl bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10"
              >
                <IconBadge Icon={pillar.Icon} tone="dark" />
                <p className="mt-4 font-semibold text-white">{pillar.title}</p>
                <p className="mt-2 text-sm text-white/60">{pillar.description}</p>
                {pillar.linkLabel && pillar.href && (
                  <Link
                    href={pillar.href}
                    className="mt-3 inline-block text-sm font-semibold text-brand-blue transition-colors hover:text-white"
                  >
                    {pillar.linkLabel} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
