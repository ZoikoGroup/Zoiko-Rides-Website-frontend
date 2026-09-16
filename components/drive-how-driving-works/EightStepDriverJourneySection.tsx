"use client";

import Image from "next/image";

interface DriverStep {
  step: string;
  title: string;
  paragraphs: string[];
  calloutLabel: string;
  calloutText: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
}

const driverSteps: DriverStep[] = [
  {
    step: "Step 1",
    title: "Step 1: Check Requirements",
    paragraphs: [
      "Before you apply, make sure you meet the basic requirements for driving in your market. These include things like age, valid licence, background checks, and vehicle requirements.",
      "Requirements vary significantly by location and local laws. Your market may have different needs than other countries or regions.",
      "Review the full requirements for your location before you apply. This saves time and helps you understand what you need to provide.",
    ],
    calloutLabel: "Important:",
    calloutText:
      " Meeting basic requirements doesn't guarantee approval. Verification, background checks and vehicle eligibility are checked separately.",
    image: "/images/drive-how-driving-works/Reviewing driver requirements.png",
    imageAlt: "Reviewing driver requirements",
    imagePosition: "right",
  },
  {
    step: "Step 2",
    title: "Step 2: Apply",
    paragraphs: [
      "Once you've confirmed you meet the requirements, you can start your application. You'll provide personal information, contact details, and background information.",
      "You'll also select or upload documents like your driver's licence, proof of insurance, and vehicle registration.",
      "The application process is designed to be straightforward. You can save your progress and come back to finish later if you need to.",
    ],
    calloutLabel: "Timeline:",
    calloutText:
      " Applications are submitted immediately, but review timing depends on verification capacity and your market's requirements.",
    image: "/images/drive-how-driving-works/Completing driver application.png",
    imageAlt: "Completing driver application",
    imagePosition: "left",
  },
  {
    step: "Step 3",
    title: "Step 3: Verify Your Identity",
    paragraphs: [
      "Identity verification is a critical step. You'll complete a product-specific verification process that may include taking a selfie, confirming your documents, and answering security questions.",
      "Verification helps us protect you, your passengers, and the Zoiko Rides community. The exact process depends on your market and local regulations.",
      "If your verification is uncertain or fails, you'll be given a chance to retry or appeal. We don't assume guilt from a failed signal — human review is part of the process.",
    ],
    calloutLabel: "Note:",
    calloutText:
      " Verification is separate from authentication (signing in). Signing in doesn't mean you're verified or approved to drive.",
    image: "/images/drive-how-driving-works/Identity verification process.png",
    imageAlt: "Identity verification process",
    imagePosition: "right",
  },
  {
    step: "Step 4",
    title: "Step 4: Become Ready",
    paragraphs: [
      "Being approved is different from being ready. Once your identity and background are verified, your vehicle needs to be checked for eligibility and condition.",
      "Vehicle inspection covers registration, insurance, safety equipment, and mechanical condition. You may also need to complete safety training or other required courses.",
      "Readiness is calculated from multiple sources: your identity, your driver credentials, your vehicle status, and applicable policy. All must align for you to go online.",
    ],
    calloutLabel: "Readiness rule:",
    calloutText:
      " If any part is missing (vehicle, training, restrictions), you won't be eligible to receive rides even if you're signed in and the app is open.",
    image: "/images/drive-how-driving-works/Overlay+Shadow.png",
    imageAlt: "Driver holding approved phone with thumbs up",
    imagePosition: "left",
  },
  {
    step: "Step 5",
    title: "Step 5: Go Online and Receive Ride Offers",
    paragraphs: [
      "Once you're ready, you can go online in the Zoiko Rides Driver app. Going online tells the system you're available to accept rides.",
      "When you're online and within an active service area, you'll start receiving ride offers. Each offer shows the earning basis, trip details, and required constraints.",
      "You can accept or decline offers. Being online doesn't guarantee rides — actual ride availability depends on current demand and your location.",
    ],
    calloutLabel: "Location matters:",
    calloutText:
      " You need current location and valid location consent to receive offers. Location data ensures safety and accurate pickup.",
    image: "/images/drive-how-driving-works/Going online and receiving offers.png",
    imageAlt: "Driver in car receiving ride offer",
    imagePosition: "right",
  },
  {
    step: "Step 6",
    title: "Step 6: Pickup and Complete the Ride",
    paragraphs: [
      "Once you accept a ride, you'll navigate to pick up your passenger using your preferred navigation app. The Zoiko Rides app provides all the details you need.",
      "When you arrive, you'll confirm arrival and wait for your passenger. The app shows wait times and handles any delays or cancellations according to the trip policy.",
      "Once your passenger boards, you complete the trip according to their route. The app provides navigation, and you'll use your vehicle's safety features.",
    ],
    calloutLabel: "Safety first:",
    calloutText:
      " The app includes safety tools for both you and your passenger. Emergency support is available through the dedicated safety channel.",
    image: "/images/drive-how-driving-works/Completing a ride.png",
    imageAlt: "Driver welcoming passenger to vehicle",
    imagePosition: "left",
  },
  {
    step: "Step 7",
    title: "Step 7: View Your Earnings",
    paragraphs: [
      "Your earnings are calculated automatically after each trip completes. You can see a breakdown showing base compensation, distance, time, any premiums or incentives, and any applicable deductions.",
      "Earnings are calculated directly under governed rules set by Zoiko Rides and your local market policy. You're not paying a hidden commission — your breakdown shows exactly what you earned and why.",
      "You can review your earnings history, trip details, and earnings statements in the Driver app at any time.",
    ],
    calloutLabel: "Earnings note:",
    calloutText:
      " No example earnings or hourly rates appear here because actual earnings vary widely by location, demand, trip length, and how you use the app.",
    image: "/images/drive-how-driving-works/Overlay+Shadow (1).png",
    imageAlt: "Driver checking earnings on mobile app",
    imagePosition: "right",
  },
  {
    step: "Step 8",
    title: "Step 8: Payouts and Account Status",
    paragraphs: [
      "Your earnings are held in a ledger that you control. You can view your account balance, schedule payouts, and track transaction history.",
      "Payout timing and methods depend on your market and the payment provider. You choose when you want your earnings transferred to your bank account.",
      "Your account dashboard shows everything: verified identity status, licence validity, vehicle inspection status, driving restrictions (if any), and account history.",
    ],
    calloutLabel: "Payout note:",
    calloutText:
      " Exact payout timing and available methods vary by market and banking partners. Check your app for your specific options.",
    image: "/images/drive-how-driving-works/Receiving payouts.png",
    imageAlt: "Driver viewing account ledger and payouts dashboard",
    imagePosition: "left",
  },
];

export default function EightStepDriverJourneySection() {
  return (
    <section className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 sm:px-10 lg:px-16">
        {/* Header - Centered */}
        <div className="mx-auto flex max-w-[850px] flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[42px]">
            The 8-step driver journey
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Here&apos;s what the driving journey looks like from start to active driver.
          </p>
        </div>

        {/* 8 Step Cards List */}
        <div className="flex w-full flex-col gap-8 sm:gap-10">
          {driverSteps.map((stepItem, index) => {
            const isImageLeft = stepItem.imagePosition === "left";

            return (
              <div
                key={index}
                className="flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center lg:gap-12"
              >
                {/* Content Left (when image is right) */}
                {!isImageLeft && (
                  <div className="flex flex-1 flex-col items-start gap-4">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-blue-600 sm:text-3xl">
                      {stepItem.title}
                    </h3>

                    {stepItem.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-sans text-sm leading-relaxed text-slate-700 sm:text-base"
                      >
                        {p}
                      </p>
                    ))}

                    <div className="mt-2 w-full rounded-lg border-l-[3px] border-blue-600 bg-[#EDF6FF] p-4 font-sans text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <span className="font-bold text-[#0A1128]">
                        {stepItem.calloutLabel}
                      </span>
                      {stepItem.calloutText}
                    </div>
                  </div>
                )}

                {/* Image Component */}
                <div
                  className={`relative my-6 h-72 w-full flex-1 overflow-hidden rounded-2xl shadow-md sm:h-80 lg:my-0 ${
                    isImageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={stepItem.image}
                    alt={stepItem.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 507px"
                  />
                </div>

                {/* Content Right (when image is left) */}
                {isImageLeft && (
                  <div className="flex flex-1 flex-col items-start gap-4 lg:order-2">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-blue-600 sm:text-3xl">
                      {stepItem.title}
                    </h3>

                    {stepItem.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-sans text-sm leading-relaxed text-slate-700 sm:text-base"
                      >
                        {p}
                      </p>
                    ))}

                    <div className="mt-2 w-full rounded-lg border-l-[3px] border-blue-600 bg-[#EDF6FF] p-4 font-sans text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <span className="font-bold text-[#0A1128]">
                        {stepItem.calloutLabel}
                      </span>
                      {stepItem.calloutText}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
