"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REQUIREMENTS = [
  {
    icon: "/images/where-we-ride-drive-locally/image 25.png",
    title: "Identity & Age",
    description:
      "You must be at least 18 years old with valid identification. We'll verify your identity during onboarding.",
    status: "✓ Final check during onboarding",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 24.png",
    title: "Driver's License",
    description:
      "A valid driver's licence required in your jurisdiction. Must be consistent with insurance and vehicle registration.",
    status: "✓ Verified in onboarding",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 23.png",
    title: "Vehicle Requirements",
    description:
      "Your vehicle must be registered in your name and meet local requirements. Year, model, and condition will be verified.",
    status: "✓ Confirmed during verification",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 27.png",
    title: "Insurance",
    description:
      "Current, valid auto insurance that covers commercial use. You'll need to provide proof during onboarding.",
    status: "✓ Required before approval",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 25 (2).png",
    title: "Background Screening",
    description:
      "We conduct background checks as required by local law. Details will be explained in the onboarding process.",
    status: "✓ Managed during verification",
  },
  {
    icon: "/images/where-we-ride-drive-locally/image 26.png",
    title: "Smart Device",
    description:
      "You'll need a smartphone with the Zoiko Rides driver app. Both iOS and Android versions are available.",
    status: "✓ Setup after approval",
  },
];

export function DriverRequirementsSection() {
  return (
    <section id="requirements" className="bg-[#f8f9fa] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Driver Requirements
            </h2>
            <p className="text-base text-stone-500 font-['Inter'] leading-6 max-w-[1065px]">
              Approved requirement categories for becoming a Zoiko Rides driver. Final eligibility is confirmed during onboarding.
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Requirements Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REQUIREMENTS.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-xl bg-white p-8 outline outline-2 outline-offset-[-2px] outline-zinc-300 hover:outline-indigo-600 transition-all shadow-sm">
                <div>
                  <div className="size-12 flex items-center justify-start">
                    <img src={item.icon} alt={item.title} className="size-12 object-contain" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-gray-900 font-['Space_Grotesk'] leading-6">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-500 font-['Inter']">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-2.5">
                  <span className="text-xs font-semibold text-[#f97316] font-['Inter'] leading-5">
                    {item.status}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Important Notice Banner */}
        <ScrollReveal delay={0.3}>
          <div className="mt-10 rounded-xl bg-indigo-600/5 p-8 border-l-4 border-indigo-600">
            <p className="text-sm leading-6 text-stone-500 font-['Inter']">
              <strong className="font-bold text-stone-600">Important:</strong> Requirements may vary by location and local regulations. The onboarding process will clarify exactly what&apos;s needed for your specific area. If you&apos;re unsure about any requirement, our support team can help during onboarding.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
