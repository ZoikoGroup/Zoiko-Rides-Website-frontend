export function RegulatoryPricingTaxSection() {
  const items = [
    {
      title: "Quotes & fares",
      desc: "The authoritative figure is the confirmed quote for your booking — see Payments help for a specific charge.",
    },
    {
      title: "Tax",
      desc: "Tax treatment follows the approved rules for your market and is reflected on your receipt, not estimated here.",
    },
    {
      title: "Receipts",
      desc: "Receipt and invoice details reflect the confirmed legal issuer for your booking and market.",
    },
  ];

  return (
    <section id="pricing" className="w-full py-16 bg-stone-100 border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Pricing, tax &amp; reporting
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-8">
            Where the real numbers live
          </h2>
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
            This page discloses categories and authority — your actual fare, tax, and receipt figures live with the transaction itself.
          </p>
        </div>

        <div className="w-full max-w-[780px] bg-white rounded-xl border border-stone-200 divide-y divide-stone-200 overflow-hidden">
          {items.map((item) => (
            <div key={item.title} className="p-4 sm:px-5 sm:py-4 flex flex-col gap-1">
              <h3 className="text-zinc-900 text-xs font-semibold font-['Inter'] leading-5">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-5">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
