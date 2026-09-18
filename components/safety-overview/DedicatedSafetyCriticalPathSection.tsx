"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function WarningIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.5 5.625V8.125M7.5 10.625H7.50625" stroke="#FFB100" strokeWidth="1.375" />
      <path
        d="M6.43709 2.43722L1.12459 11.2497C1.01569 11.4383 0.957934 11.652 0.957042 11.8698C0.956149 12.0875 1.01215 12.3017 1.1195 12.4911C1.22686 12.6806 1.38183 12.8387 1.56908 12.9498C1.75634 13.061 1.96937 13.1213 2.18709 13.1247H12.8121C13.0298 13.1213 13.2428 13.061 13.4301 12.9498C13.6174 12.8387 13.7723 12.6806 13.8797 12.4911C13.987 12.3017 14.043 12.0875 14.0421 11.8698C14.0412 11.652 13.9835 11.4383 13.8746 11.2497L8.56209 2.43722C8.44999 2.25634 8.29356 2.10707 8.10762 2.00355C7.92169 1.90003 7.7124 1.8457 7.49959 1.8457C7.28678 1.8457 7.0775 1.90003 6.89156 2.00355C6.70562 2.10707 6.5492 2.25634 6.43709 2.43722Z"
        stroke="#FFB100"
        strokeWidth="1.375"
      />
    </svg>
  );
}

const pathCards = [
  {
    title: "Priority trigger",
    description:
      "Rider/driver SOS or a severe safety signal is treated as priority — exact UI/channel availability is source-controlled.",
    mobileWidth: "w-[105px]",
  },
  {
    title: "Acknowledgment",
    description:
      "Safety ingress is designed for server acknowledgment — we don't publish an exact response time unless approved.",
    mobileWidth: "w-[154px]",
  },
  {
    title: "Attached context",
    description:
      "Trip, parties, vehicle, last-known location and communications context can be attached as permitted.",
    mobileWidth: "w-[131px]",
  },
];

export default function DedicatedSafetyCriticalPathSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-5 px-6 sm:px-10 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          Separate from support
        </span>

        <div className="flex flex-col items-start gap-[13px]">
          <h2 className="max-w-[600px] font-['Space_Grotesk'] text-[38px] font-bold leading-[42.56px] tracking-[-0.38px] text-[#12131c] md:text-[40px]">
            A dedicated safety-critical path
          </h2>
          <p className="max-w-[620px] font-['Inter'] text-[17px] leading-[27.2px] text-[#4b4e57]">
            Safety ingress has separate capacity, alerting and on-call ownership from general support.
          </p>
        </div>

        <div className="flex w-full flex-col gap-5 rounded-[20px] bg-[#0c1323] p-8">
          {/* Mobile: horizontally scrollable card row (matches Figma mobile overflow layout) */}
          <div className="flex w-full gap-4 overflow-x-auto pb-1 lg:hidden">
            {pathCards.map((card) => (
              <div
                key={card.title}
                className={`flex shrink-0 flex-col items-start gap-2 rounded-[14px] border border-[#2a2c3a] bg-[#1b1d2b] px-[18px] py-[17px] ${card.mobileWidth}`}
              >
                <h3 className="font-['Inter'] text-[13.5px] font-bold text-white">{card.title}</h3>
                <p className="font-['Inter'] text-[12px] leading-[19.2px] text-[#8b8fa3]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop: even 3-column grid */}
          <div className="hidden w-full grid-cols-3 gap-4 lg:grid">
            {pathCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-start gap-2 rounded-[14px] border border-[#2a2c3a] bg-[#1b1d2b] px-[18px] py-[17px]"
              >
                <h3 className="font-['Inter'] text-[13.5px] font-bold text-white">{card.title}</h3>
                <p className="font-['Inter'] text-[12px] leading-[19.2px] text-[#8b8fa3]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex w-full items-start gap-2.5 border-t border-[#2a2c3a] pt-[21px]">
            <span className="mt-[3px] shrink-0">
              <WarningIcon />
            </span>
            <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#f0c978]">
              Report an issue and Support never substitute for urgent Safety. Analytics, marketing or
              reporting failures cannot block safety navigation or the live safety path.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
