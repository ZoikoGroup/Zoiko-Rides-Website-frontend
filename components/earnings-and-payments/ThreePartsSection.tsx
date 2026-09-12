import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PARTS = [
  {
    icon:"/images/earnings-and-payments/svg (1).png",
    title: "Rider Price",
    description:
      "What passengers pay is set according to market pricing rules, distance, time, and demand.",
  },
  {
    icon:"/images/earnings-and-payments/svg (3).png",
    title: "Driver Earnings",
    description:
      "Driver or fleet earnings are calculated independently under approved earnings rules and parameters.",
  },
  {
    icon:"/images/earnings-and-payments/svg (2).png",
    title: "Platform Economics",
    description:
      "Internal platform economics operate separately from rider price and driver earnings.",
  },
];

export function ThreePartsSection() {
  return (
    <section id="three-parts" className="bg-[#F7F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Understand the three separate parts of every trip
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-sans text-brand-navy/60">
            Rider pricing, driver earnings, and platform economics operate independently under their
            own rules.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PARTS.map((item, index) => (
            <ScrollReveal
              key={item.title}
              delay={index * 0.08}
              className="flex flex-col items-center justify-start rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <img className="mb-5" src={item.icon} ></img>
              <h3 className="text-xl font-semibold text-brand-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/60">{item.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
