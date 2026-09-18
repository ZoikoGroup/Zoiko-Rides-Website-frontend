import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const items = [
  { label: "Payment method", iconSrc: "/images/help-centre/SVG (20).svg", href: "/payments" },
  { label: "Charge looks wrong", iconSrc: "/images/help-centre/SVG (19).svg", href: "/payments" },
  { label: "Payment failed", iconSrc: "/images/help-centre/SVG (18).svg", href: "/payments" },
  { label: "Pending payment", iconSrc: "/images/help-centre/SVG (17).svg", href: "/payments" },
  { label: "Refund", iconSrc: "/images/help-centre/SVG (16).svg", href: "/payments" },
  { label: "Unknown charge", iconSrc: "/images/help-centre/SVG (15).svg", href: "/payments" },
];

export function QuickHelp() {
  return (
    <section
      id="quick-help"
      className="w-full bg-white px-6 py-16 sm:px-12 lg:px-36"
    >
      <ScrollReveal className="mx-auto mb-7 flex max-w-[640px] flex-col gap-5 pt-[3px]">
        <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
          QUICK HELP
        </p>
        <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
          Payment &amp; pricing
        </h2>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ label, iconSrc, href }, index) => (
          <ScrollReveal
            key={label}
            delay={0.05 * (index % 3)}
          >
            <Link
              href={href}
              className="flex items-center gap-3 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-stone-100">
                <img src={iconSrc} alt={label} className="size-4" />
              </div>
              <span className="text-sm font-semibold text-zinc-900 font-['Inter']">
                {label}
              </span>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <div className="mx-auto mt-7 flex w-full max-w-[1440px] flex-wrap items-center gap-5">
        <Link
          href="/payments"
          className="rounded-[999px] outline outline-1 outline-offset-[-1px] outline-zinc-900 px-6 py-3 text-base font-semibold text-zinc-900 font-['Inter'] transition-colors hover:bg-zinc-900 hover:text-white"
        >
          View payment help
        </Link>
        <p className="max-w-[520px] text-sm text-zinc-500 font-['Inter']">
          This links to the dedicated Payments experience, which remains the
          source of truth for charges and refunds.
        </p>
      </div>
    </section>
  );
}
