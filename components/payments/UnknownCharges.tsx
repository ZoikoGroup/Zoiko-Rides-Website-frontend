import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

type ChargeCard = {
  title: string;
  description: React.ReactNode;
  cta: string;
  href: string;
  iconSrc: string;
};

const cards: ChargeCard[] = [
  {
    title: "Unknown charge",
    description: "I don't recognize this payment.",
    cta: "Check ride history →",
    href: "#receipts",
    iconSrc: "/images/where-we-ride-airports/SVG-3.svg",
  },
  {
    title: "Duplicate charge",
    description: "I see the same charge twice.",
    cta: "Compare charges →",
    href: "#charge-breakdown",
    iconSrc: "/images/where-we-ride-airports/SVG-2.svg",
  },
  {
    title: "Cancellation charge",
    description: "I was charged after cancelling.",
    cta: "Review cancellation →",
    href: "#faq",
    iconSrc: "/images/where-we-ride-airports/SVG-6.svg",
  },
  {
    title: "Previous failed payment",
    description: (
      <>
        An earlier unpaid amount appeared
        <br />
        on a later transaction.
      </>
    ),
    cta: "Understand this →",
    href: "#refunds-failed",
    iconSrc: "/images/where-we-ride-airports/SVG-1.svg",
  },
];

export function UnknownCharges() {
  return (
    <section
      id="unknown-charges"
      className="w-full bg-stone-100 py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-10">
        <ScrollReveal className="flex w-full max-w-[680px] flex-col items-center gap-5 pt-[2.5px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Unknown &amp; duplicate charges
          </p>
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-4xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk']">
              Don&apos;t recognize a charge ?
            </h2>
            <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
              Start with your ride history and payment status before contacting support — most
              <br />
              charges are explained there.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-5 pt-1 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.08}>
              <Link
                href={card.href}
                className="group flex h-52 flex-col rounded-2xl bg-white p-6 outline outline-1 outline-offset-[-1px] outline-stone-200 transition-shadow duration-300 hover:shadow-[0px_12px_32px_-12px_rgba(18,19,28,0.18)]"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50">
                  <img
                    src={card.iconSrc}
                    alt={card.title}
                    className="size-4"
                  />
                </div>
                <h3 className="pt-2.5 text-base font-bold leading-6 text-zinc-900 font-['Space_Grotesk']">
                  {card.title}
                </h3>
                <p className="pb-5 text-xs font-normal leading-5 text-gray-600 font-['Inter']">
                  {card.description}
                </p>
                <div className="mt-auto flex items-center gap-1 pb-[1.59px] text-sm font-semibold leading-5 text-blue-800 font-['Inter']">
                  <span>{card.cta.replace(" →", "")}</span>
                  <svg
                    className="size-3.5 text-blue-800 transition-transform group-hover:translate-x-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex flex-col items-center">
          <Link
            href="#support-form"
            className="rounded-[100px] bg-white px-6 py-3.5 text-base font-semibold leading-6 text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 transition-colors hover:bg-stone-50"
          >
            Still not resolved? Contact support
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
