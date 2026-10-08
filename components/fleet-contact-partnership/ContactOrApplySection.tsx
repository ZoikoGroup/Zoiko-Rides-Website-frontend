"use client";

interface ComparisonRow {
  attribute: string;
  contactPartnerships: string;
  startApplication: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    attribute: "Best for",
    contactPartnerships:
      "Questions, expansion, integration, airport, specialist or strategic partnerships",
    startApplication:
      "Operators ready to apply where applications are open",
  },
  {
    attribute: "What you share",
    contactPartnerships:
      "Organization, market, a short summary and contact details",
    startApplication:
      "Detailed operations, compliance and technology answers",
  },
  {
    attribute: "What it creates",
    contactPartnerships:
      "An enquiry that a partnership team reviews",
    startApplication:
      "An application that goes through qualification",
  },
  {
    attribute: "What it isn’t",
    contactPartnerships: "An application or an approval",
    startApplication: "An approval or a contract",
  },
];

export default function ContactOrApplySection() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="mx-auto max-w-[620px] text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Contact or apply?
          </h2>
          <p className="mt-3 font-['Inter'] text-sm leading-7 text-[#475569] sm:text-base">
            Contact Partnerships when you want to talk before applying, or when
            your enquiry doesn’t fit a standard application.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mx-auto mt-12 max-w-[800px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          {/* Table Header */}
          <div className="grid grid-cols-1 border-b border-gray-200 sm:grid-cols-[160px_1fr_1fr]">
            <div className="hidden border-r border-gray-100 p-4 sm:block" />
            <div className="border-b-2 border-[#2563EB] bg-slate-50/80 p-4 text-center sm:border-r sm:border-gray-200 sm:text-left">
              <span className="font-['Space_Grotesk'] text-base font-bold text-[#2563EB] sm:text-lg">
                Contact Partnerships
              </span>
            </div>
            <div className="p-4 text-center sm:text-left">
              <span className="font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                Start application
              </span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-100">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-[160px_1fr_1fr]"
              >
                {/* Attribute */}
                <div className="bg-gray-50/50 p-4 font-['Inter'] text-sm font-semibold text-[#0B1528] sm:border-r sm:border-gray-100">
                  {row.attribute}
                </div>

                {/* Contact Partnerships */}
                <div className="bg-slate-50/40 p-4 font-['Inter'] text-sm leading-6 text-[#0B1528] sm:border-r sm:border-gray-200">
                  {row.contactPartnerships}
                </div>

                {/* Start Application */}
                <div className="p-4 font-['Inter'] text-sm leading-6 text-[#475569]">
                  {row.startApplication}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
