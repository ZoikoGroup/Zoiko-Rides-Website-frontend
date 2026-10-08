import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionIntro } from "./shared";

const CARDS = [
  {
    label: "Leadership",
    title: "Lennox McLeod",
    description: "Founder & Executive Chairman, Zoiko Group.",
  },
  {
    label: "Company relationship",
    title: "A Zoiko Group business",
    description:
      "The specific legal entity that provides or operates the service is identified in the Terms and regulatory disclosures applicable in each market.",
  },
  {
    label: "Headquarters",
    title: "Global & European",
    description:
      "1401 21st Street, Suite R\nSacramento, CA 95811, United States\n\n167-169 Great Portland Street, 5th Floor\nLondon W1W 5PF, United Kingdom",
  },
];

const LINKS = [
  { label: "Careers", href: "/careers" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Contact", href: "/contact" },
  { label: "Group website", href: "https://zoikotech.com/" },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures" },
];

export function CorporateInfoSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro eyebrow="Company" heading="Who's behind Zoiko Rides" />

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {CARDS.map((card) => (
              <div key={card.label} className="h-full rounded-2xl bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-navy/40">
                  {card.label}
                </p>
                <p className="mt-2 font-semibold text-brand-navy">{card.title}</p>
                <p className="mt-2 whitespace-pre-line text-sm text-brand-navy/60">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
