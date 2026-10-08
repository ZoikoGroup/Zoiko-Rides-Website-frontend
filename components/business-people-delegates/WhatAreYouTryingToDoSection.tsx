"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserPlus,
  ShieldCheck,
  Users,
  KeyRound,
  UserX,
  HelpCircle,
  ArrowRight,
  Lock,
  IdCard,
  SlidersHorizontal,
  UserMinus,
} from "lucide-react";

interface TabItem {
  id: string;
  title: string;
  icon: typeof UserPlus;
  subtitle: string;
  rows: { label: string; value: string }[];
  resources: {
    type: string;
    badge: string;
    title: string;
    href: string;
  }[];
  actionText: string;
  actionHref: string;
  actionNote: string;
}

const TABS: TabItem[] = [
  {
    id: "add-people",
    title: "Add people",
    icon: UserPlus,
    subtitle:
      "Bring people into your organization’s travel program with only the access they need.",
    rows: [
      {
        label: "Who to add",
        value:
          "People who take part in your managed travel program. Guests stay separate.",
      },
      {
        label: "What to prepare",
        value:
          "Business contact details and where each person sits in your organization.",
      },
      {
        label: "Invitations",
        value: "How invitations and activation work is shown in the product.",
      },
      {
        label: "Which role",
        value: "The least access each person needs for their travel tasks.",
      },
      {
        label: "Policy",
        value: "Traveler access never overrides your travel policy.",
      },
    ],
    resources: [
      {
        type: "Guide",
        badge: "Current",
        title: "Adding people to your travel program",
        href: "/create-business-account",
      },
      {
        type: "Checklist",
        badge: "Current",
        title: "What to prepare before adding people",
        href: "/get-started-resources",
      },
      {
        type: "Explainer",
        badge: "Current",
        title: "Travelers and guests: what’s the difference?",
        href: "/business-guest-travel",
      },
    ],
    actionText: "Add people",
    actionHref: "/create-business-account",
    actionNote:
      "Changes are made in Users, travelers & delegates, never on this page.",
  },
  {
    id: "understand-roles",
    title: "Understand roles",
    icon: IdCard,
    subtitle: "Know what each kind of access means before you assign it.",
    rows: [
      {
        label: "Traveler",
        value:
          "Takes part in business travel your organization arranges. Exact permissions are set in the product.",
      },
      {
        label: "Delegate",
        value: "Does specific travel tasks for someone else, and nothing more.",
      },
      {
        label: "Administrator",
        value:
          "Manages travel setup within the permissions they’ve been given.",
      },
      {
        label: "Can roles overlap?",
        value:
          "Some people may hold more than one kind of access where the product supports it.",
      },
      {
        label: "What controls access",
        value:
          "Sign-in, organization membership, role and scope, and your policy.",
      },
    ],
    resources: [
      {
        type: "Explainer",
        badge: "Current",
        title: "Traveler, delegate and admin concepts",
        href: "/business-overview",
      },
      {
        type: "Guide",
        badge: "Current",
        title: "Choosing the right level of access",
        href: "/policies-approvals",
      },
      {
        type: "Explainer",
        badge: "Current",
        title: "How policy and roles work together",
        href: "/policies-approvals",
      },
    ],
    actionText: "View roles",
    actionHref: "/create-business-account",
    actionNote:
      "Changes are made in Users, travelers & delegates, never on this page.",
  },
  {
    id: "setup-delegates",
    title: "Set up delegates",
    icon: Users,
    subtitle: "Let someone arrange travel for others, within clear limits.",
    rows: [
      {
        label: "Choose the delegate",
        value: "An authorized person in your organization.",
      },
      {
        label: "Choose who they act for",
        value: "A specific person or group.",
      },
      {
        label: "Set the scope",
        value: "Only the travel actions and context they need.",
      },
      {
        label: "Check policy",
        value:
          "Delegated bookings still follow your policy and approvals.",
      },
      {
        label: "Visibility",
        value:
          "Travelers can see bookings made for them, as the product allows.",
      },
    ],
    resources: [
      {
        type: "Guide",
        badge: "Current",
        title: "Setting up a delegate step by step",
        href: "/create-business-account",
      },
      {
        badge: "Current",
        type: "Checklist",
        title: "Before you grant delegation",
        href: "/policies-approvals",
      },
      {
        type: "Explainer",
        badge: "Current",
        title: "What a delegate can and can’t do",
        href: "/business-solutions",
      },
    ],
    actionText: "Set up a delegate",
    actionHref: "/create-business-account",
    actionNote:
      "Changes are made in Users, travelers & delegates, never on this page.",
  },
  {
    id: "change-access",
    title: "Change access",
    icon: SlidersHorizontal,
    subtitle:
      "Update someone’s role or a delegate’s scope when their needs change.",
    rows: [
      {
        label: "Role change",
        value: "Reassess what’s needed before giving broader access.",
      },
      {
        label: "Delegate scope",
        value:
          "Check whether one person, a group or a wider scope is affected.",
      },
      {
        label: "Temporary limits",
        value: "Only where the product offers them.",
      },
      {
        label: "Moving organizations",
        value:
          "Use your current workflow. Transfers between organizations aren’t assumed.",
      },
      {
        label: "Elevated access",
        value: "Not covered by business resources.",
      },
    ],
    resources: [
      {
        type: "Guide",
        badge: "Current",
        title: "Changing a person’s access",
        href: "/create-business-account",
      },
      {
        type: "Checklist",
        badge: "Current",
        title: "Reviewing access before widening it",
        href: "/policies-approvals",
      },
      {
        type: "Explainer",
        badge: "Current",
        title: "Changing a delegate’s scope",
        href: "/create-business-account",
      },
    ],
    actionText: "Change access",
    actionHref: "/create-business-account",
    actionNote:
      "Changes are made in Users, travelers & delegates, never on this page.",
  },
  {
    id: "remove-deactivate",
    title: "Remove or deactivate",
    icon: UserMinus,
    subtitle: "End access when someone leaves or no longer needs it.",
    rows: [
      {
        label: "Someone leaves",
        value:
          "Remove or disable their access through the governed workflow.",
      },
      {
        label: "Delegate not needed",
        value: "Revoke the delegation. Past bookings stay as they were.",
      },
      {
        label: "Existing bookings",
        value: "Trip records remain and aren’t deleted.",
      },
      {
        label: "Data and privacy",
        value: "Removing access isn’t the same as deleting records.",
      },
    ],
    resources: [
      {
        type: "Guide",
        badge: "Current",
        title: "Offboarding a traveler",
        href: "/create-business-account",
      },
      {
        type: "Checklist",
        badge: "Current",
        title: "When a delegate is no longer needed",
        href: "/create-business-account",
      },
      {
        type: "Explainer",
        badge: "Current",
        title: "Access removal vs record deletion",
        href: "/privacy-policy",
      },
    ],
    actionText: "Remove access",
    actionHref: "/create-business-account",
    actionNote:
      "Changes are made in Users, travelers & delegates, never on this page.",
  },
  {
    id: "troubleshoot-access",
    title: "Troubleshoot access",
    icon: HelpCircle,
    subtitle: "Find the likely cause, then get the right help.",
    rows: [
      {
        label: "Can’t see a traveler",
        value:
          "Check organization, role and scope, then contact support.",
      },
      {
        label: "Can’t book for someone",
        value: "Check your delegation and the policy that applies.",
      },
      {
        label: "Invitation not working",
        value: "Follow the account and access recovery guidance.",
      },
      {
        label: "Access changed unexpectedly",
        value: "Ask your administrator or contact support.",
      },
      {
        label: "Wrong organization",
        value: "Make sure you’re signed in to the right organization.",
      },
    ],
    resources: [
      {
        type: "Guide",
        badge: "Current",
        title: "Fixing common access problems",
        href: "/business-support",
      },
      {
        type: "Support route",
        badge: "Current",
        title: "Account and access recovery",
        href: "/business-support",
      },
      {
        type: "Support route",
        badge: "Current",
        title: "Contact business support",
        href: "/business-support",
      },
    ],
    actionText: "Get support",
    actionHref: "/business-support",
    actionNote:
      "Support can see your organization context once you sign in.",
  },
];

export default function WhatAreYouTryingToDoSection() {
  const [activeTabId, setActiveTabId] = useState("add-people");

  const currentTab =
    TABS.find((tab) => tab.id === activeTabId) || TABS[0];

  return (
    <section
      id="what-are-you-trying-to-do"
      className="w-full scroll-mt-20 bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          What are you trying to do?
        </h2>

        {/* Tab Selector Grid (2 rows of 3 on desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTabId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`flex h-14 items-center gap-3 rounded-2xl px-5 text-left font-['Inter'] text-sm font-semibold transition-all duration-200 sm:text-base ${
                  isActive
                    ? "bg-[#2563EB] text-white shadow-sm ring-1 ring-[#2563EB]"
                    : "border border-gray-200 bg-white text-[#0B1528] hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive ? "text-white" : "text-[#0B1528]"
                  }`}
                />
                <span className="truncate">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Area: 2 Columns */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
          {/* Left Column: Detailed Specifications Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 sm:p-9">
            <div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-semibold leading-tight text-[#0B1528] sm:text-3xl">
                {currentTab.title}
              </h3>
              <p className="mt-2 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                {currentTab.subtitle}
              </p>

              {/* Specification Rows */}
              <div className="mt-8 grid grid-cols-2 divide-y divide-gray-100 border-t border-gray-100">
                {currentTab.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 py-4 sm:grid-cols-[190px_1fr] sm:gap-4"
                  >
                    <span className="font-['Inter'] text-sm font-semibold text-[#0B1528] sm:text-base">
                      {row.label}
                    </span>
                    <span className="mt-1 font-['Inter'] text-sm leading-6 text-[#475569] sm:mt-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Resources & Direct Action Card */}
          <div className="flex flex-col gap-3">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Resources
            </span>

            {/* Resource Items */}
            {currentTab.resources.map((res, idx) => (
              <Link
                key={idx}
                href={res.href}
                className="group flex flex-col gap-2 rounded-2xl bg-[#F8FAFC] p-5 transition-all duration-200 hover:bg-slate-100 hover:shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-['Inter'] text-[11px] font-semibold text-[#334155] shadow-xs">
                    {res.type}
                  </span>
                  <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-['Inter'] text-[11px] font-semibold text-[#0284C7]">
                    {res.badge}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-['Space_Grotesk'] text-sm font-bold text-[#0B1528] transition-colors group-hover:text-[#2563EB] sm:text-base">
                    {res.title}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]" />
                </div>
              </Link>
            ))}

            {/* Dark Action Card */}
            <div className="mt-1 flex flex-col items-start gap-4 rounded-2xl bg-[#0B1528] p-6 text-white shadow-md">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-['Inter'] text-xs font-semibold text-white">
                <Lock className="h-3 w-3" />
                <span>Sign-in required</span>
              </div>

              <p className="font-['Inter'] text-xs leading-5 text-blue-100 sm:text-sm">
                {currentTab.actionNote}
              </p>

              <Link
                href={currentTab.actionHref}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 py-3 font-['Inter'] text-sm font-semibold text-[#0B1528] shadow-sm transition-all duration-200 hover:bg-gray-100"
              >
                {currentTab.actionText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
