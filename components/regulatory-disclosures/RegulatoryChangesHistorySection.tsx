export function RegulatoryChangesHistorySection() {
  const versions = [
    {
      title: "Current disclosures",
      desc: "What's approved and in effect right now for each context.",
      isCurrent: true,
    },
    {
      title: "Corrections",
      desc: "Tracked with a reason and the version they replace — never a silent edit.",
      isCurrent: false,
    },
    {
      title: "Superseded records",
      desc: "Preserved and clearly marked as no longer current.",
      isCurrent: false,
    },
  ];

  return (
    <section id="history" className="w-full py-16 bg-stone-100 border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-2.5">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Changes &amp; history
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            How disclosures change over time
          </h2>
        </div>

        <div className="w-full max-w-[700px] rounded-2xl border border-stone-300 divide-y divide-stone-200 overflow-hidden bg-white">
          {versions.map((ver) => (
            <div key={ver.title} className="p-4 sm:px-5 sm:py-4 flex items-start gap-4">
              <div className="pt-1.5 shrink-0">
                <div
                  className={`size-2.5 rounded-full ${
                    ver.isCurrent ? "bg-blue-600" : "bg-stone-300"
                  }`}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
                  {ver.title}
                </h3>
                <p className="text-gray-600 text-xs font-normal font-['Inter'] leading-5">
                  {ver.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
