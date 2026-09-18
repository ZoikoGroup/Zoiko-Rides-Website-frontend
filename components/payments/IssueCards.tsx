import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

type Issue = {
  title: string;
  description: string;
  cta: string;
  href: string;
  iconSrc: string;
};

const issues: Issue[] = [
  {
    title: "Payment method",
    description: "Add, change or remove a payment method.",
    cta: "Manage methods →",
    href: "#payment-methods",
    iconSrc: "/images/where-we-ride-airports/SVG-7.svg",
  },
  {
    title: "Payment didn't go through",
    description: "Card declined or payment failed.",
    cta: "Fix failed payment →",
    href: "#refunds-failed",
    iconSrc: "/images/where-we-ride-airports/SVG-6.svg",
  },
  {
    title: "Charge looks wrong",
    description: "Charged more than expected.",
    cta: "Understand the charge →",
    href: "#charge-breakdown",
    iconSrc: "/images/where-we-ride-airports/SVG-5.svg",
  },
  {
    title: "Pending payment",
    description: "Temporary authorization or pending transaction.",
    cta: "Explain pending →",
    href: "#pending-payments",
    iconSrc: "/images/where-we-ride-airports/SVG-4.svg",
  },
  {
    title: "Unknown charge",
    description: "Don't recognize a payment.",
    cta: "Investigate charge →",
    href: "#unknown-charges",
    iconSrc: "/images/where-we-ride-airports/SVG-3.svg",
  },
  {
    title: "Duplicate charge",
    description: "Charged twice for the same ride.",
    cta: "Review duplicate →",
    href: "#unknown-charges",
    iconSrc: "/images/where-we-ride-airports/SVG-2.svg",
  },
  {
    title: "Refund",
    description: "Check a refund or refund status.",
    cta: "Track refund →",
    href: "#refunds-failed",
    iconSrc: "/images/where-we-ride-airports/SVG-1.svg",
  },
  {
    title: "Receipt / invoice",
    description: "Find or request a payment record.",
    cta: "Get receipt →",
    href: "#receipts",
    iconSrc: "/images/where-we-ride-airports/SVG.svg",
  },
];

export function IssueCards() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 xl:px-0">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-11">
        <ScrollReveal className="flex w-full max-w-[976px] flex-col items-center gap-3 pt-[2.5px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Get help
          </p>
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
            Choose the issue that matches your situation
          </h2>
          <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
            Pick the option closest to your issue to get to the right answer quickly.
          </p>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {issues.map((issue, index) => (
            <ScrollReveal key={issue.title} delay={index * 0.05}>
              <Link
                href={issue.href}
                className="flex h-56 flex-col rounded-2xl bg-white p-[25px] outline outline-1 outline-offset-[-1px] outline-stone-200 transition-shadow duration-300 hover:shadow-[0px_12px_32px_-12px_rgba(18,19,28,0.18)]"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50">
                  <img
                    src={issue.iconSrc}
                    alt={issue.title}
                    className="size-5"
                  />
                </div>
                <h3 className="pt-3.5 text-base font-bold leading-6 text-zinc-900 font-['Space_Grotesk']">
                  {issue.title}
                </h3>
                <p className="pt-2 text-sm font-normal leading-5 text-gray-600 font-['Inter']">
                  {issue.description}
                </p>
                <span className="mt-auto pb-[1.59px] text-sm font-semibold leading-5 text-blue-800 font-['Inter']">
                  {issue.cta}
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
