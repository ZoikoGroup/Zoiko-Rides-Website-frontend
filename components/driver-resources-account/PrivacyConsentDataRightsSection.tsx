"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface DataClassCard {
  title: string;
  description: string;
}

const dataClasses: DataClassCard[] = [
  {
    title: "Standard personal data",
    description:
      "Name, contact info, locale. Handled according to approved data-protection policy.",
  },
  {
    title: "Sensitive personal data",
    description:
      "Location history, health/disability, identity media, background checks. Receive stronger access and retention controls.",
  },
  {
    title: "Financial data",
    description:
      "Balances, payout status, earnings. Managed separately by our Finance domains.",
  },
];

export default function PrivacyConsentDataRightsSection() {
  return (
    <section id="privacy-and-consent" className="w-full bg-[#f8fafc] py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Privacy, consent and data rights
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            We protect your personal data and give you control. Here&apos;s how.
          </p>
        </div>

        {/* Part 1: Data classes and protection */}
        <div className="w-full">
          <h3 className="mb-6 font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
            Data classes and protection
          </h3>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {dataClasses.map((card, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <h4 className="font-['Space_Grotesk'] text-xl font-bold text-[#0A1128]">
                  {card.title}
                </h4>
                <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-600">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Your privacy rights */}
        <div className="w-full">
          <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
            Your privacy rights
          </h3>
          <p className="mt-2 font-sans text-base font-normal leading-7 text-slate-700 sm:text-lg">
            You can request to access, export, restrict or delete your personal data. These are called Data Subject or privacy requests.
          </p>

          <div className="mt-6 rounded-xl border-l-4 border-blue-600 bg-[#EDF6FF] p-6 shadow-sm">
            <p className="font-sans text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              <span className="font-bold text-[#0A1128]">Important:</span>{" "}
              Privacy requests are verified for your identity and subject to applicable law, exemptions, and retention obligations. We cannot delete data where the law requires us to keep it (legal holds, regulated retention). We will explain any exemptions.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
