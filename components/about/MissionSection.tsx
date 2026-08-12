import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATEMENTS = [
  {
    label: "Our purpose",
    text: "Make existing mobility capacity work better for the people and places that depend on it.",
  },
  {
    label: "Our vision",
    text: "A world where dependable, accessible and accountable mobility is available wherever people need to go.",
  },
  {
    label: "Our mission",
    text: "Connect riders, drivers and transport partners through a governed mobility platform that makes journeys easier to access, plan and understand — and easier to operate responsibly.",
  },
];

export function MissionSection() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Purpose, vision and mission</h2>
          <p className="mt-3 text-white/50">
            Three distinct statements — not the same idea said three ways.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STATEMENTS.map((statement) => (
              <div
                key={statement.label}
                className="h-full rounded-2xl bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  {statement.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{statement.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
