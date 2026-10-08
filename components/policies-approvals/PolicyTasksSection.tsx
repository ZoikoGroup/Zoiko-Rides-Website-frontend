"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  GitMerge,
  TriangleAlert,
  BookOpen,
  Menu,
  CircleQuestionMark,
} from "lucide-react";

type TabKey = "understand" | "prepare" | "configure" | "why-blocked" | "exception";

interface ResourceItem {
  badge1: string;
  badge2: string;
  badge2Type?: "green" | "blue";
  title: string;
  href?: string;
}

interface TabData {
  id: TabKey;
  labelTop: string;
  labelBottom: string;
  icon: typeof FileText;
  heading: string;
  subheading: string;
  rows: {
    question: string;
    answer: string;
  }[];
  resources: ResourceItem[];
  buttonText: string;
  buttonHref: string;
}

const TABS: TabData[] = [
  {
    id: "understand",
    labelTop: "Understand policy",
    labelBottom: "rules",
    icon: BookOpen,
    heading: "Understand policy rules",
    subheading: "Know what your travel policy controls and who it applies to.",
    rows: [
      {
        question: "What do policies control?",
        answer: "Who can book which rides, when, where and at whose cost.",
      },
      {
        question: "Who do they apply to?",
        answer: "Travelers, delegates, teams or roles your organization chooses.",
      },
      {
        question: "Why is a ride blocked?",
        answer: "The booking shows the reason category. Hidden rules aren’t guessed at.",
      },
      {
        question: "Why is approval needed?",
        answer: "The request fell outside what the policy allows without review.",
      },
      {
        question: "Which version applies?",
        answer: "The current version at the time of booking.",
      },
      {
        question: "Where can I see our rules?",
        answer: "Sign in to view your organization’s policies.",
      },
    ],
    resources: [
      {
        badge1: "Explainer",
        badge2: "Current",
        badge2Type: "green",
        title: "How business travel policies work",
        href: "/business-solutions",
      },
      {
        badge1: "Guide",
        badge2: "Current",
        badge2Type: "green",
        title: "Reading your organization’s policy",
        href: "/business-solutions",
      },
      {
        badge1: "Product route",
        badge2: "Sign-in required",
        badge2Type: "blue",
        title: "View your policies",
        href: "/create-business-account",
      },
    ],
    buttonText: "View your policies",
    buttonHref: "/create-business-account",
  },
  {
    id: "prepare",
    labelTop: "Prepare a policy",
    labelBottom: "",
    icon: Menu,
    heading: "Prepare a policy",
    subheading: "Work these out before you set a policy up.",
    rows: [
      {
        question: "Goal",
        answer: "What travel behavior the policy should guide.",
      },
      {
        question: "Audience",
        answer: "Which travelers, roles or teams it covers.",
      },
      {
        question: "Ride scope",
        answer: "Which ride types and services are relevant.",
      },
      {
        question: "Time and place",
        answer: "The time and location conditions you need, where supported.",
      },
      {
        question: "Cost",
        answer: "Which cost center pays. Finance settings stay separate.",
      },
      {
        question: "Exceptions",
        answer: "What review path you’ll need for one-off cases.",
      },
      {
        question: "Ownership",
        answer: "Who maintains the policy and approves changes.",
      },
    ],
    resources: [
      {
        badge1: "Checklist",
        badge2: "Current",
        badge2Type: "green",
        title: "Before you create a travel policy",
        href: "/business-solutions",
      },
      {
        badge1: "Guide",
        badge2: "Current",
        badge2Type: "green",
        title: "Writing a clear travel policy",
        href: "/business-solutions",
      },
      {
        badge1: "Product route",
        badge2: "Sign-in required",
        badge2Type: "blue",
        title: "Create a policy",
        href: "/create-business-account",
      },
    ],
    buttonText: "Create a policy",
    buttonHref: "/create-business-account",
  },
  {
    id: "configure",
    labelTop: "Configure approval",
    labelBottom: "steps",
    icon: GitMerge,
    heading: "Configure approval steps",
    subheading: "Decide who reviews requests that need approval.",
    rows: [
      {
        question: "Who approves",
        answer: "Approvers come from your organization’s roles and reporting lines.",
      },
      {
        question: "How many steps",
        answer: "One or more steps, as set up in the product.",
      },
      {
        question: "Backup approvers",
        answer: "Only if your product setup supports it.",
      },
      {
        question: "Time limits",
        answer: "Set in the product. None are assumed here.",
      },
      {
        question: "Reasons",
        answer: "Approvers may be asked to give a reason, where required.",
      },
      {
        question: "Overrides",
        answer: "Handled only through governed rules, never from this page.",
      },
    ],
    resources: [
      {
        badge1: "Guide",
        badge2: "Current",
        badge2Type: "green",
        title: "Setting up approval steps",
        href: "/business-solutions",
      },
      {
        badge1: "Explainer",
        badge2: "Current",
        badge2Type: "green",
        title: "Who can approve a ride",
        href: "/business-people-delegates",
      },
      {
        badge1: "Product route",
        badge2: "Sign-in required",
        badge2Type: "blue",
        title: "Configure approvals",
        href: "/create-business-account",
      },
    ],
    buttonText: "Configure approvals",
    buttonHref: "/create-business-account",
  },
  {
    id: "why-blocked",
    labelTop: "Why a ride needs",
    labelBottom: "approval or is blocked",
    icon: CircleQuestionMark,
    heading: "Why a ride needs approval or is blocked",
    subheading: "Understand the result you’re seeing and what to do next.",
    rows: [
      {
        question: "Why was approval requested?",
        answer: "The booking shows which policy reason applies.",
      },
      {
        question: "Why was it blocked?",
        answer: "Check the reason shown, then your policy or an admin.",
      },
      {
        question: "Can I bypass it?",
        answer: "No, unless your organization has an exception process.",
      },
      {
        question: "Who can approve?",
        answer: "Only the current authorized approvers.",
      },
      {
        question: "Can support override it?",
        answer: "Support can point you to your organization’s process.",
      },
      {
        question: "What if the policy changed?",
        answer: "The version in effect at the time of booking applies.",
      },
    ],
    resources: [
      {
        badge1: "Explainer",
        badge2: "Current",
        badge2Type: "green",
        title: "Approval and blocked results explained",
        href: "/business-solutions",
      },
      {
        badge1: "Guide",
        badge2: "Current",
        badge2Type: "green",
        title: "What to do when a ride is blocked",
        href: "/business-support",
      },
      {
        badge1: "Support route",
        badge2: "Current",
        badge2Type: "green",
        title: "Business travel support",
        href: "/business-support",
      },
    ],
    buttonText: "Check your booking",
    buttonHref: "/create-business-account",
  },
  {
    id: "exception",
    labelTop: "Handle an exception",
    labelBottom: "",
    icon: TriangleAlert,
    heading: "Handle an exception",
    subheading: "What to do when the policy doesn’t fit the situation.",
    rows: [
      {
        question: "One-off need",
        answer: "Use your exception or review process, where offered.",
      },
      {
        question: "Urgent travel",
        answer: "There’s no emergency bypass. For danger, use safety help.",
      },
      {
        question: "Policy looks wrong",
        answer: "Ask the policy owner or an admin to review it.",
      },
      {
        question: "Approver unavailable",
        answer: "Follow your organization’s configured process.",
      },
      {
        question: "Frequent exceptions",
        answer: "The policy owner may want to review the rule.",
      },
      {
        question: "Keeping records",
        answer: "Reason, approver and version stay on record.",
      },
    ],
    resources: [
      {
        badge1: "Guide",
        badge2: "Current",
        badge2Type: "green",
        title: "Requesting a policy exception",
        href: "/create-business-account",
      },
      {
        badge1: "Explainer",
        badge2: "Current",
        badge2Type: "green",
        title: "When to review a policy",
        href: "/business-solutions",
      },
      {
        badge1: "Product route",
        badge2: "Sign-in required",
        badge2Type: "blue",
        title: "Exception requests",
        href: "/create-business-account",
      },
    ],
    buttonText: "Request an exception",
    buttonHref: "/create-business-account",
  },
];

export default function PolicyTasksSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("understand");

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section id="tasks-section" className="w-full scroll-mt-20 bg-white py-16 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Heading */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1528] font-['Space_Grotesk'] leading-tight">
            What are you trying to do?
          </h2>
        </div>

        {/* Tab Buttons Row matching Figma cards */}
        <div className="flex items-stretch gap-3 overflow-x-auto pb-4 no-scrollbar pt-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[210px] min-h-[128px] p-5 rounded-2xl flex flex-col justify-between items-start text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-white ring-1 ring-[#2563EB] shadow-[0px_14px_30px_0px_rgba(36,87,255,0.12)] border border-[#2563EB]"
                    : "bg-[#F1F5F9] border border-transparent hover:bg-slate-200/60"
                }`}
              >
                <div className="w-6 h-6 flex items-center justify-center text-[#2563EB]">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="text-base font-semibold text-[#0B1528] font-['Inter'] leading-5 mt-4">
                  {tab.labelTop}
                  {tab.labelBottom && (
                    <>
                      <br />
                      {tab.labelBottom}
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Content Box matching Figma outline and layout */}
        <div className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Heading + Q&A Rows */}
            <div className="lg:col-span-8 flex flex-col justify-start">
              {/* Tab Title & Subtitle */}
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1528] font-['Space_Grotesk'] leading-tight mb-2">
                {currentTab.heading}
              </h3>
              <p className="text-base text-slate-500 font-normal font-['Inter'] mb-6">
                {currentTab.subheading}
              </p>

              {/* Rows */}
              <div className="flex flex-col divide-y divide-slate-100">
                {currentTab.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="py-4.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-8"
                  >
                    <div className="w-full sm:w-64 shrink-0 text-base font-bold font-['Inter'] text-[#0B1528] leading-6">
                      {row.question}
                    </div>
                    <div className="flex-1 text-base font-normal font-['Inter'] text-slate-600 leading-6">
                      {row.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Resources & CTA Button */}
            <div className="lg:col-span-4 flex flex-col gap-3.5 pt-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5 font-['Inter']">
                Resources
              </div>

              {/* Resource Cards */}
              {currentTab.resources.map((res, idx) => {
                const cardInner = (
                  <div
                    key={idx}
                    className="p-4.5 rounded-2xl bg-[#F8FAFC] border border-slate-100 flex flex-col items-start gap-2.5 transition-all hover:bg-slate-50 hover:border-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-semibold font-['Inter']">
                        {res.badge1}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold font-['Inter'] ${
                          res.badge2Type === "blue"
                            ? "bg-blue-50 text-[#2563EB] border border-blue-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        {res.badge2}
                      </span>
                    </div>

                    <div className="text-base font-bold font-['Space_Grotesk'] text-[#0B1528] leading-snug group-hover:text-[#2563EB] transition-colors">
                      {res.title}
                    </div>
                  </div>
                );

                if (res.href) {
                  return (
                    <Link key={idx} href={res.href} className="group block transition-transform hover:-translate-y-0.5">
                      {cardInner}
                    </Link>
                  );
                }

                return cardInner;
              })}

              {/* CTA Button */}
              <div className="pt-2">
                <Link
                  href={currentTab.buttonHref}
                  className="w-full inline-flex min-h-12 px-6 py-3.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-full font-semibold text-base font-['Inter'] justify-center items-center text-center shadow-sm transition-all"
                >
                  {currentTab.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
