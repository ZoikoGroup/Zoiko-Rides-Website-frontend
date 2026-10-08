import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const pages = [
  {
    emoji: "📋",
    title: "Terms & Conditions",
    description:
      "Complete terms governing use of Zoiko Rides platform and services.",
    cta: "Read Terms →",
    href: "/terms-of-service",
  },
  {
    emoji: "🔒",
    title: "Privacy Policy",
    description: "How we collect, use, and protect your personal data.",
    cta: "Read Privacy Policy →",
    href: "/privacy-policy",
  },
  {
    emoji: "🍪",
    title: "Cookie Policy",
    description:
      "Information about cookies and tracking technologies we use.",
    cta: "Read Cookie Policy →",
    href: "/cookie-policy",
  },
  {
    emoji: "♿",
    title: "Accessibility Statement",
    description:
      "Our commitment to digital accessibility and WCAG compliance.",
    cta: "Read Statement →",
    href: "/accessibility-statement",
  },
  {
    emoji: "⚖️",
    title: "Regulatory Disclosures",
    description: "Required regulatory notices and compliance information.",
    cta: "View Disclosures →",
    href: "/regulatory-disclosures",
  },
  {
    emoji: "🤝",
    title: "Partnership Terms",
    description: "Terms for business partners and integration agreements.",
    cta: "View Partnership Terms →",
    href: "/terms-of-service",
  },
];

export default function RelatedLegalPagesSection() {
  return (
    <section className="w-full bg-white py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-8">
        <div className="flex flex-col items-start gap-2 text-left">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 9
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Related Legal &amp;
            <br />
            Privacy Pages
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Access additional Zoiko Rides legal documents and policies.
          </p>
        </div>
        <div className="flex w-full flex-col gap-6">
          {pages.map((page) => (
            <Link
              key={page.title}
              href={page.href}
              className="w-full rounded-lg border border-[#e8e8e8] p-6 text-center transition-shadow hover:shadow-md block"
            >
              <h3 className="font-['Inter'] text-[18.7px] font-bold text-[#1a1a1a]">
                {page.emoji} {page.title}
              </h3>
              <p className="pt-2 font-['Inter'] text-base leading-[25.6px] text-[#1a1a1a]">
                {page.description}
              </p>
              <span className="mt-2 inline-block font-['Inter'] text-base font-semibold text-[#5b5ff5]">
                {page.cta}
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
