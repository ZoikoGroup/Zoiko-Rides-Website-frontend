export function RegulatoryInsuranceClaimsSection() {
  const items = [
    {
      title: "Summary only",
      desc: "We show an approved summary of applicable coverage where one exists — not full policy terms.",
    },
    {
      title: "Claims",
      desc: "A specific claim is handled through the approved claims process, not adjudicated on this page.",
    },
    {
      title: "No guarantee",
      desc: "Nothing here is a guarantee of coverage for a specific incident — that depends on the facts of the case and applicable policy.",
    },
  ];

  return (
    <section id="insurance" className="w-full py-16 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-2.5">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Insurance &amp; claims
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            How insurance disclosure works here
          </h2>
        </div>

        <div className="w-full max-w-[780px] rounded-xl border border-stone-200 divide-y divide-stone-200 overflow-hidden bg-white">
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
