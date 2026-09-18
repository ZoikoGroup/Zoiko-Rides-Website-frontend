import { ScrollReveal } from "@/components/shared/ScrollReveal";

type Action = {
  title: string;
  cta: string;
  href: string;
  renderIcon: () => React.ReactNode;
};

const actions: Action[] = [
  {
    title: "Find a past receipt",
    cta: "Search →",
    href: "#faq",
    renderIcon: () => (
      <svg className="size-4 text-blue-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="6.5" cy="6.5" r="4.5" />
        <path d="M10 10l3.5 3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Resend a receipt",
    cta: "Resend →",
    href: "#faq",
    renderIcon: () => (
      <svg className="size-4 text-blue-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
        <path d="M2.5 4.5l5.5 4 5.5-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Download receipt",
    cta: "Download →",
    href: "#faq",
    renderIcon: () => (
      <svg className="size-4 text-blue-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M8 2.5v7.5M4.5 7l3.5 3.5L11.5 7M2.5 13.5h11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Request an invoice",
    cta: "Request →",
    href: "#faq",
    renderIcon: () => (
      <img src="/images/where-we-ride-airports/SVG.svg" alt="Invoice" className="size-4" />
    ),
  },
  {
    title: "Business invoice",
    cta: "Go to Business →",
    href: "/business-overview",
    renderIcon: () => (
      <svg className="size-4 text-blue-600" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2.5" y="2" width="7.5" height="12" rx="1" />
        <path d="M10 5.5h3.5v8.5H10M5 5h2M5 8h2M5 11h2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function ReceiptsInvoices() {
  return (
    <section
      id="receipts"
      className="w-full bg-white py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Receipt sample card */}
        <ScrollReveal className="w-full max-w-[460px] shrink-0 overflow-hidden rounded-3xl bg-white shadow-[0px_24px_48px_-24px_rgba(18,19,28,0.18)] outline outline-1 outline-offset-[-1px] outline-stone-200">
          <div className="border-b border-stone-200 px-6 py-6 flex flex-col gap-1">
            <span className="inline-block w-fit rounded-[100px] bg-indigo-50 px-2.5 py-1 text-xs font-bold uppercase leading-5 tracking-wide text-blue-800 font-['Inter']">
              Receipt
            </span>
            <h3 className="pt-[5px] text-base font-bold leading-7 text-zinc-900 font-['Space_Grotesk']">
              Riverside Mall → Downtown
            </h3>
            <p className="text-xs font-normal leading-5 text-gray-500 font-['Inter']">
              Tue, 9 Sep · Receipt #ZR-••••291
            </p>
          </div>
          <div className="px-6 py-5">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-normal leading-6 text-gray-600 font-['Inter']">
                Total paid
              </span>
              <span className="text-sm font-medium leading-6 text-zinc-900 font-['JetBrains_Mono'] font-mono">
                $16.90
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-normal leading-6 text-gray-600 font-['Inter']">
                Payment method
              </span>
              <span className="text-sm font-normal leading-6 text-zinc-900 font-['Inter']">
                Visa •••• 4821
              </span>
            </div>
          </div>
          <div className="flex gap-2.5 px-6 pb-5">
            <a
              href="#support-form"
              className="rounded-[100px] bg-blue-600 px-4 pb-2.5 pt-2 text-sm font-semibold leading-5 text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Download receipt
            </a>
            <a
              href="#support-form"
              className="rounded-[100px] bg-white px-4 pb-2.5 pt-2 text-sm font-semibold leading-5 text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 transition-colors hover:bg-stone-50"
            >
              Resend
            </a>
          </div>
        </ScrollReveal>

        {/* Right column */}
        <ScrollReveal
          delay={0.15}
          className="flex w-full max-w-[560px] flex-col items-start gap-5 pt-[2.5px]"
        >
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Receipts &amp; invoices
          </p>
          <div className="flex flex-col gap-3 self-stretch">
            <h2 className="text-4xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk']">
              Receipts, ready when needed
            </h2>
            <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
              Find, download or request records for any completed ride.
            </p>
          </div>

          <div className="flex flex-col gap-3 self-stretch pt-2">
            {actions.map((action) => (
              <a
                key={action.title}
                href={action.href}
                className="flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 outline outline-1 outline-offset-[-1px] outline-stone-200 transition-shadow duration-300 hover:shadow-[0px_12px_32px_-12px_rgba(18,19,28,0.14)]"
              >
                <div className="flex size-9 items-center justify-center rounded-[10px] bg-indigo-50 shrink-0">
                  {action.renderIcon()}
                </div>
                <span className="text-sm font-bold leading-6 text-zinc-900 font-['Inter']">
                  {action.title}
                </span>
                <span className="ml-auto pb-[0.59px] text-sm font-semibold leading-5 text-blue-800 font-['Inter']">
                  {action.cta}
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
