import { ScrollReveal } from "@/components/shared/ScrollReveal";

const rows = [
  {
    service: "Google Maps",
    purpose: "Navigation & Location Services",
    license: "Commercial License",
  },
  {
    service: "Stripe",
    purpose: "Payment Processing",
    license: "Service Agreement",
  },
  {
    service: "React",
    purpose: "UI Framework",
    license: "MIT License",
  },
  {
    service: "Node.js",
    purpose: "Server Runtime",
    license: "MIT License",
  },
  {
    service: "PostgreSQL",
    purpose: "Database",
    license: "PostgreSQL License",
  },
  {
    service: "Inter Font",
    purpose: "Typography",
    license: "OFL License",
  },
];

export default function ThirdPartyNoticesSection() {
  return (
    <section id="third-party-notices" className="w-full bg-[#fbfcff] py-16 lg:py-[70px] scroll-mt-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile heading (lg:hidden) */}
        <div className="flex w-full flex-col items-start gap-2 text-left lg:hidden">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 4
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Third-Party
            <br />
            Notices &amp;
            <br />
            Attribution
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Comprehensive list of third-party services, libraries, and
            providers used in Zoiko Rides platform.
          </p>
        </div>

        {/* Desktop heading (hidden below lg) */}
        <h2 className="hidden w-full text-center font-['Space_Grotesk'] text-[28px] font-bold leading-[34px] text-[#1a1a1a] lg:block lg:text-[40px] lg:leading-[48px]">
          Third-Party Notices &amp; Attribution
        </h2>

        <div className="w-full overflow-x-auto rounded-lg bg-white shadow-[0px_2px_8px_rgba(0,0,0,0.05)]">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="bg-[#0e1e4c]">
                <th className="px-5 py-5 font-['Inter'] text-[15.2px] font-bold text-white">
                  Service/Library
                </th>
                <th className="px-5 py-5 font-['Inter'] text-[15.2px] font-bold text-white">
                  Purpose
                </th>
                <th className="px-5 py-5 font-['Inter'] text-[15.2px] font-bold text-white">
                  License
                </th>
                <th className="px-5 py-5 font-['Inter'] text-[15.2px] font-bold text-white">
                  Attribution
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.service} className="border-b border-[#e8e8e8]">
                  <td className="px-5 py-5 font-['Inter'] text-base font-medium text-[#111827]">
                    {row.service}
                  </td>
                  <td className="px-5 py-5 font-['Inter'] text-base text-[#1a1a1a]">
                    {row.purpose}
                  </td>
                  <td className="px-5 py-5 font-['Inter'] text-base text-[#1a1a1a]">
                    {row.license}
                  </td>
                  <td className="px-5 py-5 font-['Inter'] text-base text-[#5b5ff5] underline">
                    View
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </section>
  );
}
