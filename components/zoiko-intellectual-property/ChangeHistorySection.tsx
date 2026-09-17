import { ScrollReveal } from "@/components/shared/ScrollReveal";

const entries = [
  {
    date: "December 14, 2024",
    title: "Version 2.1.0 - Current",
    description:
      "Added new open-source attribution section, updated Google Maps licensing, and expanded API usage guidelines for partners.",
  },
  {
    date: "October 8, 2024",
    title: "Version 2.0.0",
    description:
      "Major update with comprehensive brand guidelines, new trademark registration, and enhanced third-party attribution.",
  },
  {
    date: "June 15, 2024",
    title: "Version 1.5.0",
    description:
      "Added media kit download, clarified commercial usage restrictions, and updated font licensing information.",
  },
  {
    date: "January 1, 2024",
    title: "Version 1.0.0 - Initial Release",
    description:
      "Initial intellectual property and brand guidelines document published for public reference.",
  },
];

export default function ChangeHistorySection() {
  return (
    <section className="w-full bg-white py-16 lg:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile heading (lg:hidden) */}
        <div className="flex w-full flex-col items-start gap-2 text-left lg:hidden">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 7
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Changes &amp;
            <br />
            Version History
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Timeline of policy updates, effective dates, and changes to this
            document.
          </p>
        </div>

        {/* Desktop heading (hidden below lg) */}
        <div className="hidden w-full flex-col items-center gap-2 text-center lg:flex">
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[34px] text-[#1a1a1a] lg:text-[40px] lg:leading-[48px]">
            Changes &amp; Version History
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666] lg:text-[17.6px] lg:leading-[28.16px]">
            Timeline of policy updates, effective dates, and changes to this
            document.
          </p>
        </div>

        <div className="flex w-full flex-col gap-8 pt-2 lg:pl-8">
          {entries.map((entry) => (
            <div
              key={entry.title}
              className="w-full rounded border-l-[3px] border-[#5b5ff5] bg-[#f9f9f9] p-8"
            >
              <span className="block font-['Inter'] text-[14.4px] font-bold uppercase text-[#5b5ff5]">
                {entry.date}
              </span>
              <h3 className="pt-2 font-['Inter'] text-[17.6px] font-bold text-[#1a1a1a]">
                {entry.title}
              </h3>
              <p className="pt-2 font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                {entry.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
