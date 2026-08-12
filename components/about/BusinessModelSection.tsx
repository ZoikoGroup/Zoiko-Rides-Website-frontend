import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LEDGER = [
  { label: "What the rider pays", value: "Trip fare" },
  { label: "What supply earns", value: "Driver / fleet settlement" },
  { label: "What the platform retains", value: "Service economics" },
];

export function BusinessModelSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
              Economics
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
              How does Zoiko Rides make money?
            </h2>
            <p className="mt-4 text-brand-navy/60">
              Passenger price, driver or fleet earnings, and platform economics are treated as
              separate governed calculations. This makes it possible to control and reconcile what
              the rider pays, what supply earns, and what the platform retains — without
              pretending they&apos;re the same number.
            </p>
            <p className="mt-4 text-brand-navy/60">
              Where upfront estimates are available, the displayed price is based on the trip and
              market conditions at quote time, and is governed by the current product terms. Exact
              prices, fees and earnings vary by market, product and trip.
            </p>
          </div>

          <div>
            <div className="divide-y divide-brand-navy/10 border-t border-brand-navy/10">
              {LEDGER.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-4">
                  <p className="font-semibold text-brand-navy">{row.label}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-navy/40">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-brand-navy/50">
              Three separately governed calculations — reconciled, not merged into one number.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
