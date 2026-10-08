"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Info, ShieldAlert } from "lucide-react";

interface JourneyStageItem {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  badge?: string;
  safetyAlert?: boolean;
  features: { label: string; text: string }[];
  note?: string;
  primaryBtn: { text: string; href: string };
  secondaryBtn: { text: string; href: string };
}

const journeyStages: JourneyStageItem[] = [
  {
    id: "stage-1",
    number: 1,
    title: "Book a ride",
    subtitle:
      "Book for yourself, an employee or someone you’re allowed to book for.",
    features: [
      {
        label: "Booking for employees",
        text: "Admins and delegates book in Business, after signing in.",
      },
      {
        label: "Who can book for whom",
        text: "Set by roles and delegation in your organization.",
      },
      {
        label: "Pickup and destination",
        text: "Choose exact places and add pickup notes.",
      },
      {
        label: "Ride options and price",
        text: "Depend on your policy. You’ll see a quote before booking.",
      },
      {
        label: "Billing",
        text: "Charged to your organization or cost center, where set up.",
      },
      {
        label: "Approval",
        text: "Some rides need approval under your policy.",
      },
    ],
    note: "This page explains booking. It doesn’t create or confirm a booking.",
    primaryBtn: {
      text: "Book a business ride",
      href: "/create-business-account",
    },
    secondaryBtn: {
      text: "Who can book for whom",
      href: "/business-people-delegates",
    },
  },
  {
    id: "stage-2",
    number: 2,
    title: "Manage an upcoming ride",
    subtitle: "Check details and make changes before the ride starts.",
    features: [
      {
        label: "Find the ride",
        text: "In your business trips, after signing in.",
      },
      {
        label: "Traveler, pickup and time",
        text: "Shown in the trip before the driver is dispatched.",
      },
      {
        label: "Driver assignment",
        text: "The trip shows when a driver is assigned.",
      },
      {
        label: "Making changes",
        text: "Possible before dispatch, depending on status and policy.",
      },
      {
        label: "Cancel or rebook",
        text: "Follows your current cancellation policy.",
      },
      {
        label: "Scheduled rides",
        text: "See Scheduled travel for rides booked well ahead.",
      },
    ],
    primaryBtn: {
      text: "Open your trips",
      href: "/create-business-account",
    },
    secondaryBtn: {
      text: "Scheduled travel",
      href: "/business-scheduled-travel",
    },
  },
  {
    id: "stage-3",
    number: 3,
    title: "Manage an in-progress ride",
    subtitle: "Follow a ride that’s happening now.",
    safetyAlert: true,
    features: [
      {
        label: "Track the ride",
        text: "Open the trip in Trips & live journeys.",
      },
      {
        label: "Reaching the traveler",
        text: "Use the contact options in the trip. Personal numbers stay private.",
      },
      {
        label: "Changes during the ride",
        text: "Limited, and depend on the trip and your market.",
      },
      {
        label: "Delays or service issues",
        text: "Contact support from the trip.",
      },
    ],
    note: "Live details like arrival time, driver, vehicle and route come only from the live trip, never from this page.",
    primaryBtn: {
      text: "Open live trip",
      href: "/create-business-account",
    },
    secondaryBtn: {
      text: "Get support",
      href: "/business-support",
    },
  },
  {
    id: "stage-4",
    number: 4,
    title: "Change, cancel or rebook",
    subtitle:
      "Update a booking or replace a ride, without losing records.",
    features: [
      {
        label: "Booking changes",
        text: "Depend on the booking’s status and your policy.",
      },
      {
        label: "During the ride",
        text: "Handled separately, with tighter limits.",
      },
      {
        label: "Cancelling",
        text: "Your current policy sets any fees or deadlines.",
      },
      {
        label: "No ride arrived",
        text: "Follow the failed-ride guidance.",
      },
      {
        label: "Rebooking",
        text: "Creates a new booking. The original record stays.",
      },
      {
        label: "Charges and refunds",
        text: "Shown in your trip or statement, from current policy.",
      },
    ],
    primaryBtn: {
      text: "Manage a booking",
      href: "/create-business-account",
    },
    secondaryBtn: {
      text: "Cancellation policy",
      href: "/policies-approvals",
    },
  },
  {
    id: "stage-5",
    number: 5,
    title: "Resolve a ride issue",
    subtitle: "Get the right help for the problem.",
    safetyAlert: true,
    features: [
      {
        label: "Late or delayed",
        text: "Check the live trip, then contact support.",
      },
      {
        label: "Canceled",
        text: "See rebooking options.",
      },
      {
        label: "Didn’t happen",
        text: "Follow the failed-ride guidance.",
      },
      {
        label: "Billing question",
        text: "See Costs, billing & reporting.",
      },
    ],
    primaryBtn: {
      text: "Get support",
      href: "/business-support",
    },
    secondaryBtn: {
      text: "Rebooking guidance",
      href: "#browse-guides",
    },
  },
];

export default function BrowseByJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeStage, setActiveStage] = useState(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleTabClick = (stageNum: number, id: string) => {
    setActiveStage(stageNum);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="browse-by-journey"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-[#F8FAFC] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Section Header */}
        <div className="flex flex-col items-start">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            Browse by journey
          </span>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            What are you trying to do?
          </h2>
        </div>

        {/* Layout: Sticky Left Navigation + Stacked Right Cards */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr]">
          {/* Left Sticky Navigation Menu */}
          <div className="sticky top-24 hidden flex-col rounded-2xl bg-white p-2.5 shadow-sm border border-gray-200 lg:flex">
            {journeyStages.map((stage) => {
              const isActive = activeStage === stage.number;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleTabClick(stage.number, stage.id)}
                  className={`flex w-full items-center gap-3.5 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B1528] text-white shadow-sm"
                      : "text-[#334155] hover:bg-gray-100"
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-['Space_Grotesk'] text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#2563EB] text-white"
                        : "bg-gray-100 text-[#334155]"
                    }`}
                  >
                    {stage.number}
                  </div>
                  <span className="font-['Inter'] text-sm font-semibold leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stacked Cards */}
          <div className="flex flex-col gap-8">
            {journeyStages.map((stage) => (
              <div
                key={stage.id}
                id={stage.id}
                onMouseEnter={() => setActiveStage(stage.number)}
                className="scroll-mt-24 flex flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8"
              >
                {/* Header */}
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] font-['Space_Grotesk'] text-xs font-bold text-white lg:hidden">
                      {stage.number}
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-semibold text-[#0B1528] sm:text-3xl">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="mt-1 font-['Inter'] text-sm font-normal leading-6 text-[#334155] sm:text-base">
                    {stage.subtitle}
                  </p>
                </div>

                {/* Safety Alert (if applicable) */}
                {stage.safetyAlert && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert className="h-5 w-5 text-red-600" />
                      <p className="font-['Inter'] text-sm text-[#0B1528]">
                        <span className="font-bold text-red-700">Safety concern?</span>{" "}
                        <span className="text-red-700">Use safety help first.</span>
                      </p>
                    </div>
                    <Link
                      href="/rider-safety"
                      className="inline-flex items-center rounded-full bg-red-600 px-5 py-2 font-['Inter'] text-xs font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
                    >
                      Get safety help now
                    </Link>
                  </div>
                )}

                {/* Feature 2-Column Grid */}
                <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
                  {stage.features.map((feat, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="font-['Inter'] text-sm font-bold text-[#0B1528] sm:text-base">
                        {feat.label}
                      </span>
                      <span className="mt-1 font-['Inter'] text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {feat.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Note Banner (if applicable) */}
                {stage.note && (
                  <div className="mt-6 flex items-center gap-2.5 rounded-2xl bg-[#EEF2FF] px-4 py-3.5 text-[#3730A3]">
                    <Info className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <p className="font-['Inter'] text-xs font-medium leading-5 text-[#2563EB] sm:text-sm">
                      {stage.note}
                    </p>
                  </div>
                )}

                {/* Bottom Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={stage.primaryBtn.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#2563EB] px-6 py-2.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8]"
                  >
                    {stage.primaryBtn.text}
                  </Link>

                  <Link
                    href={stage.secondaryBtn.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-2.5 font-['Inter'] text-sm font-semibold text-[#0B1528] transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
                    >
                    {stage.secondaryBtn.text}
                  </Link>

                  <span className="font-['Inter'] text-xs font-normal text-gray-500">
                    Sign-in required
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
