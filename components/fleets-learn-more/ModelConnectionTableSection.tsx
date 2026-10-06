import React from "react";

interface TableRow {
  area: string;
  apiFederated: React.ReactNode;
  connectorFederated: React.ReactNode;
  zoikoManaged: React.ReactNode;
}

const TABLE_ROWS: TableRow[] = [
  {
    area: "Identity",
    apiFederated: (
      <>
        Your partner credentials and scoped
        <br className="hidden xl:inline" /> access
      </>
    ),
    connectorFederated: (
      <>
        Linked through the connector, plus
        <br className="hidden xl:inline" /> your partner identity
      </>
    ),
    zoikoManaged: (
      <>
        A managed Zoiko account and
        <br className="hidden xl:inline" /> workspace
      </>
    ),
  },
  {
    area: "Trip exchange",
    apiFederated: "Zoiko’s standard APIs and events",
    connectorFederated: (
      <>
        The connector translates your vendor’s
        <br className="hidden xl:inline" /> data
      </>
    ),
    zoikoManaged: (
      <>
        Jobs and workflows run in
        <br className="hidden xl:inline" /> Zoiko
      </>
    ),
  },
  {
    area: "Availability",
    apiFederated: "Your own availability feed",
    connectorFederated: "Your vendor or connector feed",
    zoikoManaged: (
      <>
        Shifts and availability managed
        <br className="hidden xl:inline" /> in Zoiko
      </>
    ),
  },
  {
    area: "Quality data",
    apiFederated: "Partner events and metrics",
    connectorFederated: "Connector data, standardized",
    zoikoManaged: "Zoiko operational data",
  },
  {
    area: "Certification",
    apiFederated: (
      <>
        Conformance testing before production,
        <br className="hidden xl:inline" /> where it applies
      </>
    ),
    connectorFederated: (
      <>
        Connector certification plus your
        <br className="hidden xl:inline" /> configuration
      </>
    ),
    zoikoManaged: (
      <>
        Managed setup and readiness
        <br className="hidden xl:inline" /> checks
      </>
    ),
  },
  {
    area: "If something fails",
    apiFederated: (
      <>
        Protection at your system edge, with
        <br className="hidden xl:inline" /> replay protection
      </>
    ),
    connectorFederated: (
      <>
        The adapter is isolated from your
        <br className="hidden xl:inline" /> systems
      </>
    ),
    zoikoManaged: (
      <>
        Operational controls in the
        <br className="hidden xl:inline" /> Managed Console
      </>
    ),
  },
];

export const ModelConnectionTableSection = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-white flex justify-center">
      <div className="w-full max-w-[1280px] flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            How each model connects
          </h2>
          <p className="mt-3 text-[rgba(79,82,98,1)] text-sm sm:text-base font-normal font-['Inter'] leading-relaxed max-w-[640px]">
            Technology is one part of readiness. A strong API doesn’t replace fleet, driver,
            <br className="hidden sm:inline" /> vehicle or quality requirements.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="w-full overflow-x-auto rounded-[22px] sm:rounded-[26px] border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="bg-[#12131C] text-white">
                <th className="py-5 px-6 sm:px-8 font-bold font-['Space_Grotesk'] text-sm sm:text-base w-[22%]">
                  Area
                </th>
                <th className="py-5 px-6 sm:px-8 font-bold font-['Space_Grotesk'] text-sm sm:text-base w-[26%]">
                  API Federated
                </th>
                <th className="py-5 px-6 sm:px-8 font-bold font-['Space_Grotesk'] text-sm sm:text-base w-[26%]">
                  Connector Federated
                </th>
                <th className="py-5 px-6 sm:px-8 font-bold font-['Space_Grotesk'] text-sm sm:text-base w-[26%]">
                  Zoiko Managed
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {TABLE_ROWS.map((row, idx) => (
                <tr key={idx} className="bg-white">
                  <td className="py-5 px-6 sm:px-8 font-bold font-['Inter'] text-sm sm:text-[15px] text-[rgba(18,19,28,1)]">
                    {row.area}
                  </td>
                  <td className="py-5 px-6 sm:px-8 font-normal font-['Inter'] text-xs sm:text-sm text-[rgba(79,82,98,1)] leading-relaxed">
                    {row.apiFederated}
                  </td>
                  <td className="py-5 px-6 sm:px-8 font-normal font-['Inter'] text-xs sm:text-sm text-[rgba(79,82,98,1)] leading-relaxed">
                    {row.connectorFederated}
                  </td>
                  <td className="py-5 px-6 sm:px-8 font-normal font-['Inter'] text-xs sm:text-sm text-[rgba(79,82,98,1)] leading-relaxed">
                    {row.zoikoManaged}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
