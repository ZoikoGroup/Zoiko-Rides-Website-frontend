import { ScrollReveal } from "@/components/shared/ScrollReveal";

const EXPECTATIONS = [
  {
    title: "Exterior & Interior",
    description: "Clean, well-maintained exterior and interior condition",
    tag: "Required",
    tagVariant: "required",
  },
  {
    title: "Safety Equipment",
    description: "Working seatbelts, airbags, and safety features",
    tag: "Required",
    tagVariant: "required",
  },
  {
    title: "Roadworthy Condition",
    description: "Brakes, lights, steering, and engine in working order",
    tag: "Required",
    tagVariant: "required",
  },
  {
    title: "Technical Criteria",
    description: "Market-specific emissions, inspection, or registration standards",
    tag: "Market Specific",
    tagVariant: "market",
  },
];

export function ConditionExpectationsSection() {
  return (
    <section className="bg-gray-50/90 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Vehicle condition expectations
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPECTATIONS.map((item, index) => {
            const isRequired = item.tagVariant === "required";
            return (
              <ScrollReveal
                key={item.title}
                delay={index * 0.08}
                className="flex flex-col items-center justify-between rounded-2xl border border-gray-200/80 bg-white p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <h3 className="text-base font-semibold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-brand-navy/60">{item.description}</p>
                </div>

                <div className="mt-6">
                  {isRequired ? (
                    <span className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-xs font-medium text-brand-navy/70">
                      {item.tag}
                    </span>
                  ) : (
                    <span className="inline-block rounded-lg bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      {item.tag}
                    </span>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
