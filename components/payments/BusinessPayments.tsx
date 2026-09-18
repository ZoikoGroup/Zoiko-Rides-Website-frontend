import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

type Card = {
  title: string;
  description: React.ReactNode;
  iconSrc: string;
};

const cards: Card[] = [
  {
    title: "Business payment method",
    description: (
      <>
        <span className="block sm:whitespace-nowrap">Manage company payment options and who can</span>
        <span className="block">use them.</span>
      </>
    ),
    iconSrc: "/images/where-we-ride-airports/SVG (3).svg",
  },
  {
    title: "Invoices",
    description: (
      <>
        <span className="block sm:whitespace-nowrap">View and manage business invoices in one</span>
        <span className="block">dashboard.</span>
      </>
    ),
    iconSrc: "/images/where-we-ride-airports/SVG (2).svg",
  },
  {
    title: "Expense records",
    description: "Keep ride records ready to export for expenses.",
    iconSrc: "/images/where-we-ride-airports/SVG (1).svg",
  },
];

export function BusinessPayments() {
  return (
    <section
      className="relative w-full py-20 px-6 md:px-12 xl:px-0 flex flex-col justify-start items-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage:
          "url('/images/where-we-ride-airports/Section - 09. BUSINESS PAYMENTS — DARK ACCENT.png')",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-10">
        <ScrollReveal className="flex w-full max-w-[680px] flex-col items-center gap-5 pt-[2.5px] pb-[0.01px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-indigo-300 font-['Inter']">
            Business payments
          </p>
          <div className="flex flex-col items-center gap-3 self-stretch">
            <h2 className="text-4xl font-bold leading-10 text-white font-['Space_Grotesk']">
              Business payments
            </h2>
            <p className="text-base font-normal leading-6 text-[#B7B9C8] font-['Inter']">
              Keep company rides and billing organized in one place.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
          {cards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.08}>
              <div className="flex h-full flex-col rounded-[20px] bg-[#1C1E2B] p-6 lg:p-7 outline outline-1 outline-offset-[-1px] outline-[#2C2E3D] gap-1.5">
                <div className="flex size-11 items-center justify-center rounded-xl bg-white/10">
                  <img
                    src={card.iconSrc}
                    alt={card.title}
                    className="size-5"
                  />
                </div>
                <h3 className="pt-2.5 text-base font-bold leading-6 text-white font-['Space_Grotesk']">
                  {card.title}
                </h3>
                <div className="text-sm font-normal leading-5 text-gray-400 font-['Inter']">
                  {card.description}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex flex-col items-center">
          <Link
            href="/business-overview"
            className="rounded-[100px] bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] transition-colors hover:bg-blue-700"
          >
            Go to Zoiko for Business
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
