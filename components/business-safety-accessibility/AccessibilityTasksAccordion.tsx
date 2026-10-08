"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, AlertCircle, ArrowRight } from "lucide-react";

interface AccordionItemData {
  id: string;
  number: string;
  isRedNumber?: boolean;
  title: string;
  subtitle: string;
  urgentBanner?: {
    textBold: string;
    textNormal: string;
    ctaText: string;
    ctaHref: string;
  };
  rows: {
    label: string;
    value: string;
  }[];
  badges: {
    tag: string;
    text: string;
    href?: string;
  }[];
  buttonText: string;
  buttonHref: string;
}

const accordionItems: AccordionItemData[] = [
  {
    id: "01",
    number: "01",
    title: "Prepare accessible travel",
    subtitle: "Get the right details ready before booking, and only what the trip needs.",
    rows: [
      {
        label: "Traveler needs",
        value: "Only assistance or capability needs that matter for the ride.",
      },
      {
        label: "Ride context",
        value: "Whether it’s an employee, guest, delegated or scheduled ride.",
      },
      {
        label: "Vehicle capability",
        value: "Choose from the options in the booking flow.",
      },
      {
        label: "Communication",
        value: "Use the communication preference settings, where available.",
      },
      {
        label: "Pickup notes",
        value: "Add practical access notes where the booking allows.",
      },
      {
        label: "Privacy",
        value: "Leave out diagnoses, medical history or unrelated personal details.",
      },
    ],
    badges: [
      {
        tag: "Checklist",
        text: "Preparing an accessible business ride",
        href: "#matching-section",
      },
      {
        tag: "Guide",
        text: "Adding assistance needs to a booking",
        href: "/book-manage-travel",
      },
    ],
    buttonText: "Open booking accessibility",
    buttonHref: "/create-business-account",
  },
  {
    id: "02",
    number: "02",
    title: "Understand assistance options",
    subtitle: "Know what you can ask for and what a request means.",
    rows: [
      {
        label: "What can I request?",
        value: "The assistance and capability options shown in the booking flow.",
      },
      {
        label: "Is it guaranteed?",
        value: "No. The booking flow confirms what’s available for each ride.",
      },
      {
        label: "Can needs be saved?",
        value: "Only where the product offers a saved profile.",
      },
      {
        label: "Can an admin add them?",
        value: "A delegate or admin can, within the access they’ve been given.",
      },
      {
        label: "Can guests ask for help?",
        value: "Yes, through Guest travel, where supported.",
      },
    ],
    badges: [
      {
        tag: "Explainer",
        text: "How capability matching works",
        href: "#matching-section",
      },
      {
        tag: "Guide",
        text: "Guest accessibility requests",
        href: "/business-guest-travel",
      },
    ],
    buttonText: "See assistance options",
    buttonHref: "#matching-section",
  },
  {
    id: "03",
    number: "03",
    title: "Safety before a ride",
    subtitle: "A few checks that make every ride safer.",
    rows: [
      {
        label: "Check ride details",
        value: "Use your booking and trip view as the source of truth.",
      },
      {
        label: "Know the safety tools",
        value: "Find the in-ride safety features before you go.",
      },
      {
        label: "Plan the pickup",
        value: "Add clear pickup and access notes where supported.",
      },
      {
        label: "Check assistance",
        value: "Confirm requested needs in the trip view, where shown.",
      },
      {
        label: "Know who to contact",
        value: "Safety help is for danger. Support is for everything else.",
      },
    ],
    badges: [
      {
        tag: "Guide",
        text: "Ride safety basics for business travelers",
        href: "/rider-safety",
      },
      {
        tag: "Explainer",
        text: "Safety help vs support",
        href: "/business-support",
      },
    ],
    buttonText: "Open your trips",
    buttonHref: "/book-manage-travel",
  },
  {
    id: "04",
    number: "04",
    isRedNumber: true,
    title: "Safety during a ride",
    subtitle: "Get the right help quickly while the ride is happening.",
    urgentBanner: {
      textBold: "Immediate danger?",
      textNormal: " Use safety help first, not support.",
      ctaText: "Get safety help now",
      ctaHref: "/rider-safety",
    },
    rows: [
      {
        label: "Assistance need not met",
        value: "Contact accessibility support from your live trip.",
      },
      {
        label: "Route or pickup confusion",
        value: "Use live trip support.",
      },
      {
        label: "Driver or vehicle question",
        value: "Check the live trip view only.",
      },
      {
        label: "General concern",
        value: "Use non-emergency support.",
      },
    ],
    badges: [
      {
        tag: "Guide",
        text: "What to do during a ride",
        href: "/rider-safety",
      },
    ],
    buttonText: "Open live trip support",
    buttonHref: "/rider-safety",
  },
  {
    id: "05",
    number: "05",
    title: "Report an accessibility or service issue",
    subtitle: "Tell us what went wrong so the right team can follow up.",
    rows: [
      {
        label: "Assistance not provided",
        value: "Use the accessibility issue report.",
      },
      {
        label: "Wrong vehicle for the need",
        value: "Use the accessibility issue report.",
      },
      {
        label: "Refused or canceled for accessibility",
        value: "Goes to a support escalation. This page doesn’t decide outcomes.",
      },
      {
        label: "Service quality",
        value: "Use non-emergency support.",
      },
      {
        label: "Safety incident",
        value: "Use the safety incident report, not general support.",
      },
      {
        label: "Claims or insurance",
        value: "Use the claims route where available.",
      },
    ],
    badges: [
      {
        tag: "Support route",
        text: "Report an accessibility issue",
        href: "/report-an-issue",
      },
      {
        tag: "Safety route",
        text: "Report a safety incident",
        href: "/rider-safety",
      },
    ],
    buttonText: "Report an issue",
    buttonHref: "/report-an-issue",
  },
  {
    id: "06",
    number: "06",
    title: "Get non-emergency help",
    subtitle: "For anything that isn’t urgent.",
    rows: [
      {
        label: "Booking questions",
        value: "Business travel support.",
      },
      {
        label: "Assistance follow-up",
        value: "Accessibility support.",
      },
      {
        label: "Account or access",
        value: "Business account support.",
      },
      {
        label: "Feedback",
        value: "Share feedback through support.",
      },
    ],
    badges: [
      {
        tag: "Support route",
        text: "Business travel support",
        href: "/business-support",
      },
      {
        tag: "Guide",
        text: "Getting help with a business ride",
        href: "/help-center",
      },
    ],
    buttonText: "Get non-emergency help",
    buttonHref: "/business-support",
  },
];

export default function AccessibilityTasksAccordion() {
  // Allow multiple items to be open; 01 and 04 open initially for great immediate UX
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "01": true,
    "02": false,
    "03": false,
    "04": false,
    "05": false,
    "06": false,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="tasks-section"
      className="w-full scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        
        {/* Left Sticky Column */}
        <div className="flex w-full flex-col lg:sticky lg:top-24 lg:w-[380px] lg:shrink-0">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            What are you trying<br className="hidden sm:inline" /> to do?
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-7 text-[#475569]">
            Open the one that fits. Each shows what to know and where to go next.
          </p>

          <div className="relative mt-8 h-64 w-full overflow-hidden rounded-3xl shadow-sm ring-1 ring-black/5">
            <Image
              src="/images/business-safety-and-accessibility/Driver and passenger smiling inside a car (1).png"
              alt="Driver and passenger inside car"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 380px"
            />
          </div>
        </div>

        {/* Right Accordion List */}
        <div className="flex flex-1 flex-col divide-y divide-gray-200">
          {accordionItems.map((item) => {
            const isOpen = !!openItems[item.id];

            return (
              <div key={item.id} className="py-6 first:pt-0 last:pb-0">
                {/* Accordion Header Button */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-4 text-left transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    {/* Number Badge */}
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-['Space_Grotesk'] text-base font-semibold text-white transition-transform group-hover:scale-105 ${
                        item.isRedNumber ? "bg-[#C4362B]" : "bg-[#2457FF]"
                      }`}
                    >
                      {item.number}
                    </span>

                    {/* Title */}
                    <span className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528] transition-colors group-hover:text-blue-600 sm:text-2xl">
                      {item.title}
                    </span>
                  </div>

                  {/* Expand / Collapse Chevron */}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="mt-5 pl-0 sm:pl-14">
                    {/* Subtitle */}
                    <p className="font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                      {item.subtitle}
                    </p>

                    {/* Urgent Alert Banner (Item 04) */}
                    {item.urgentBanner && (
                      <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="h-5 w-5 shrink-0 text-[#C4362B]" />
                          <p className="font-['Inter'] text-sm sm:text-base">
                            <span className="font-bold text-[#C4362B]">
                              {item.urgentBanner.textBold}
                            </span>
                            <span className="text-[#C4362B]">
                              {item.urgentBanner.textNormal}
                            </span>
                          </p>
                        </div>
                        <Link
                          href={item.urgentBanner.ctaHref}
                          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full bg-[#C4362B] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-red-700"
                        >
                          {item.urgentBanner.ctaText}
                        </Link>
                      </div>
                    )}

                    {/* Spec Key-Value Rows */}
                    <div className="mt-6 flex flex-col divide-y divide-gray-100 rounded-xl border border-gray-100 bg-gray-50/50">
                      {item.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-6 sm:px-5 sm:py-3.5"
                        >
                          <span className="font-['Inter'] text-sm font-semibold text-[#0B1528] sm:w-56 sm:shrink-0">
                            {row.label}
                          </span>
                          <span className="font-['Inter'] text-sm leading-6 text-[#475569]">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Related Resources Badges */}
                    {item.badges.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        {item.badges.map((b) =>
                          b.href ? (
                            <Link
                              key={b.text}
                              href={b.href}
                              className="group inline-flex items-center gap-2 rounded-xl bg-gray-100 px-3.5 py-2 text-sm text-[#0B1528] transition-all hover:bg-gray-200"
                            >
                              <span className="rounded-full bg-white px-2 py-0.5 font-['Inter'] text-xs font-semibold text-[#475569] shadow-sm">
                                {b.tag}
                              </span>
                              <span className="font-['Inter'] font-semibold transition-colors group-hover:text-[#2457FF]">
                                {b.text}
                              </span>
                            </Link>
                          ) : (
                            <div
                              key={b.text}
                              className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-3.5 py-2 text-sm text-[#0B1528]"
                            >
                              <span className="rounded-full bg-white px-2 py-0.5 font-['Inter'] text-xs font-semibold text-[#475569] shadow-sm">
                                {b.tag}
                              </span>
                              <span className="font-['Inter'] font-semibold">
                                {b.text}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {/* Bottom CTA Button */}
                    <div className="mt-6">
                      <Link
                        href={item.buttonHref}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2457FF] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
                      >
                        {item.buttonText}
                      </Link>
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
