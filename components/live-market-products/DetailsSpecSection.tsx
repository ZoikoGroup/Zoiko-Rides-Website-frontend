import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DETAILS_ROWS = [
  {
    label: "Typical capacity",
    value: "Up to 4 passengers",
    isMuted: false,
  },
  {
    label: "Luggage",
    value: "Standard capacity",
    isMuted: false,
  },
  {
    label: "Wheelchair accessibility",
    value: "Not published for this product",
    isMuted: true,
  },
  {
    label: "Airport eligibility",
    value: "Confirmed at trip time",
    isMuted: true,
  },
  {
    label: "Scheduling support",
    value: "Enabled for this market",
    isMuted: false,
  },
];

export function DetailsSpecSection() {
  return (
    <section id="details-section" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col gap-2 pb-8">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-500">
            DETAILS · STANDARD
          </span>
          <h2 className="font-heading text-3xl font-bold text-zinc-900 sm:text-4xl">
            What &ldquo;Details&rdquo; actually shows
          </h2>
          <p className="max-w-xl font-sans text-base text-zinc-600">
            Missing data is suppressed or shown neutrally — never treated as
            &ldquo;No.&rdquo;
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="divide-y divide-stone-200 rounded-[20px] bg-stone-100 p-6 sm:p-8">
            {DETAILS_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-4 text-sm"
              >
                <span className="font-heading font-medium text-zinc-900">
                  {row.label}
                </span>
                <span
                  className={`font-sans text-right ${
                    row.isMuted
                      ? "text-xs font-normal text-zinc-500"
                      : "text-xs font-medium text-zinc-900 sm:text-sm"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
