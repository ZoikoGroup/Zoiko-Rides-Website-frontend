import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FACTS = [
  {
    label: "What we are",
    value: "A ride-hailing and mobility platform.",
  },
  {
    label: "How we operate",
    value:
      "A partner-led network connecting riders with qualified drivers and transport partners under market-specific rules.",
  },
  {
    label: "Journeys",
    value: "On-demand, scheduled and airport rides where those products are live.",
  },
  {
    label: "Part of",
    value: "Zoiko Group. The market service operator is disclosed separately where required.",
  },
  {
    label: "Global headquarters",
    value: "1401 21st Street, Suite R\nSacramento, CA 95811, United States",
    italic: true,
  },
  {
    label: "European headquarters",
    value: "167-169 Great Portland Street, 5th Floor\nLondon W1W 5PF, United Kingdom",
    italic: true,
  },
];

export function ScopeSection() {
  return (
    <section className="bg-[#eae8e3]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                {fact.label}
              </p>
              <p
                className={`mt-2 whitespace-pre-line text-brand-navy/70 ${fact.italic ? "italic" : ""}`}
              >
                {fact.value}
              </p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
