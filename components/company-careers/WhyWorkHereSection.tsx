import Image from "next/image";

interface WorkArea {
  icon: string;
  emojiIcon: string;
  title: string;
  description: string;
}

const workAreas: WorkArea[] = [
  {
    icon: "/images/company-careers/icon-realtime-dispatch.webp",
    emojiIcon: "/images/company-careers/emoji-realtime-dispatch.webp",
    title: "Realtime & Dispatch",
    description:
      "Build the live systems that match riders with drivers, manage supply across markets, and handle real-time operational challenges.",
  },
  {
    icon: "/images/company-careers/icon-marketplace-core.webp",
    emojiIcon: "/images/company-careers/emoji-marketplace-core.webp",
    title: "Marketplace Core",
    description:
      "Design and build the core platform that powers booking, reservations, policy enforcement, and the entire rider and driver experience.",
  },
  {
    icon: "/images/company-careers/icon-federation-fleet.webp",
    emojiIcon: "/images/company-careers/emoji-federation-fleet.webp",
    title: "Federation & Fleet",
    description:
      "Create systems that enable multiple operators and fleet partners to work together seamlessly while maintaining operational consistency.",
  },
  {
    icon: "/images/company-careers/icon-financial-platform.webp",
    emojiIcon: "/images/company-careers/emoji-financial-platform.webp",
    title: "Financial Platform",
    description:
      "Build the financial infrastructure for payments, payouts, reconciliation, and compliance across multiple markets and operators.",
  },
  {
    icon: "/images/company-careers/icon-platform-security.webp",
    emojiIcon: "/images/company-careers/emoji-platform-security.webp",
    title: "Platform & Security",
    description:
      "Architect the foundation: infrastructure, deployment, observability, security, and resilience that powers the entire system.",
  },
  {
    icon: "/images/company-careers/icon-safety-operations.webp",
    emojiIcon: "/images/company-careers/emoji-safety-operations.webp",
    title: "Safety & Operations",
    description:
      "Develop systems and tools that keep riders and drivers safe, handle incidents, and provide critical support across all operations.",
  },
];

export default function WhyWorkHereSection() {
  return (
    <section
      id="explore-careers"
      className="w-full px-6 py-16 lg:px-[140px] lg:py-[84px] scroll-mt-20"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8 lg:items-center lg:gap-12">
        <div className="flex flex-col items-start gap-2 lg:items-center">
          <h2 className="text-left font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:text-center lg:text-[40px] lg:leading-[64px]">
            Why work on this problem
          </h2>
          <p className="text-left text-[17px] leading-[27.2px] text-[#6b7280] lg:text-center">
            Zoiko Rides is designed as a real-time, regulated mobility
            operating system with federated supply and evidence-first
            controls. These areas represent the key technical and
            operational challenges we&apos;re solving.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {workAreas.map((area) => (
            <div
              key={area.title}
              className="relative flex h-full flex-col items-start gap-4 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-8"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563eb] to-[#ff6b35] lg:hidden"
              />
              <Image
                src={area.emojiIcon}
                alt=""
                width={40}
                height={40}
                unoptimized
                className="lg:hidden"
              />
              <div className="hidden size-16 items-center justify-center rounded-lg bg-[#d3e0fb] lg:flex">
                <Image
                  src={area.icon}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                />
              </div>
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#1f2937]">
                {area.title}
              </h3>
              <p className="text-[15.2px] leading-[24.32px] text-[#6b7280]">
                {area.description}
              </p>
              <a
                href="#open-roles"
                className="mt-auto pt-1 text-[15.2px] leading-[24.32px] font-medium text-[#2563eb] hover:underline"
              >
                View roles →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
