import { ScrollReveal } from "@/components/shared/ScrollReveal";

const items = [
  {
    emoji: "🔒",
    title: "Proprietary Software",
    description:
      "Zoiko Rides platform and core algorithms are proprietary. Reverse engineering is prohibited.",
  },
  {
    emoji: "🔌",
    title: "API & Integrations",
    description:
      "Use of Zoiko Rides APIs is governed by Developer Terms of Service and API License Agreement.",
  },
  {
    emoji: "📖",
    title: "Open-Source Components",
    description:
      "We use several open-source libraries. See full attribution and licenses below.",
  },
];

export default function SoftwareApisOpenSourceSection() {
  return (
    <section className="w-full bg-[#0e1e4c] py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-8">
        <div className="flex flex-col items-start gap-2 text-left">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 3
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-white">
            Software, APIs &amp;
            <br />
            Open-Source
            <br />
            Notices
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-white/80">
            Proprietary software, API licensing, and open-source component
            credits.
          </p>
        </div>
        <div className="flex w-full flex-col gap-8">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-6">
              <span className="shrink-0 text-[32px] leading-none">
                {item.emoji}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-['Inter'] text-[17.6px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-[15.2px] leading-[22.8px] text-white/85">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
