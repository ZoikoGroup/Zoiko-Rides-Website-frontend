"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, FileText, ChevronRight } from "lucide-react";

interface MatrixRow {
  topic: string;
  meaning: string;
  where: string;
  whereType?: "blue" | "orange";
  whereHref?: string;
}

interface BottomChip {
  type: string;
  title: string;
  status: string;
  href?: string;
}

interface TabData {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  warningNotice?: string;
  actionButton?: { text: string; href: string };
  rows: MatrixRow[];
  chips: BottomChip[];
}

const tabsData: TabData[] = [
  {
    id: "understand-costs",
    name: "Understand costs",
    title: "Understand costs",
    subtitle: "What the different amounts mean, and why they can differ.",
    rows: [
      {
        topic: "Trip price vs your cost",
        meaning:
          "A trip’s price isn’t the same as how it’s allocated to a cost center or shown on your balance.",
        where: "Your statement",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Adjustments",
        meaning: "A change creates a new record. The original stays.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Taxes and fees",
        meaning:
          "Shown on the statement or receipt itself. They vary by market.",
        where: "Your statement",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Currency",
        meaning:
          "Each document’s currency follows its market and billing entity. Nothing is silently converted.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Disputes",
        meaning: "Depends on what’s wrong.",
        where: "Discrepancy guide",
        whereType: "orange",
        whereHref: "#find-right-place",
      },
    ],
    chips: [
      {
        type: "Glossary",
        title: "Business finance terms",
        status: "Current",
        href: "#financial-records",
      },
      {
        type: "Guide",
        title: "Trip price, posting, statement and report",
        status: "Current",
        href: "#financial-records",
      },
    ],
  },
  {
    id: "cost-controls",
    name: "Cost controls",
    title: "Cost controls",
    subtitle:
      "How cost centers, budgets and billing entities work together.",
    rows: [
      {
        topic: "Cost center",
        meaning:
          "A way to allocate costs within your organization, where supported.",
        where: "Cost centers & budgets",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Budget",
        meaning: "A way to monitor or control spending, where supported.",
        where: "Cost centers & budgets",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Billing entity",
        meaning: "The organization details used for billing.",
        where: "Billing entities",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Travel policy",
        meaning: "Decides who can book and at whose cost.",
        where: "Policies & approvals",
        whereType: "orange",
        whereHref: "/policies-approvals",
      },
      {
        topic: "Set up or change",
        meaning: "Always in your signed-in cost tools.",
        where: "Cost centers & budgets",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
    ],
    chips: [
      {
        type: "Guide",
        title: "Setting up cost centers",
        status: "Current",
        href: "/create-business-account",
      },
      {
        type: "Explainer",
        title: "How policy and cost centers connect",
        status: "Current",
        href: "/policies-approvals",
      },
    ],
  },
  {
    id: "statements-billing",
    name: "Statements & billing",
    title: "Statements & billing",
    subtitle: "Find and read your organization’s billing documents.",
    rows: [
      {
        topic: "Find a statement",
        meaning: "Authorized users find them in billing.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Line items",
        meaning: "Use the labels and glossary on the document itself.",
        where: "Your statement",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Billing period",
        meaning: "Shown on the statement where it applies.",
        where: "Your statement",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Who issues and who pays",
        meaning:
          "Set by commercial agreements, not by your org structure.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Download",
        meaning: "Available formats are shown in billing.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Something’s wrong",
        meaning:
          "Raise it with billing support. Documents aren’t edited here.",
        where: "Business support",
        whereType: "orange",
        whereHref: "/business-support",
      },
    ],
    chips: [
      {
        type: "Statement help",
        title: "Reading your business statement",
        status: "Current",
        href: "#financial-records",
      },
      {
        type: "Glossary",
        title: "Statement terms explained",
        status: "Current",
        href: "#financial-records",
      },
    ],
  },
  {
    id: "operational-reporting",
    name: "Operational reporting",
    title: "Operational reporting",
    subtitle: "Use reports to monitor travel activity and spending.",
    warningNotice:
      "Reports summarize your data. They are never the system of record for money, bookings or trips.",
    rows: [
      {
        topic: "Trip activity",
        meaning: "See how and when your organization travels.",
        where: "Reports",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Spend analysis",
        meaning: "A summary view. Not your ledger balance.",
        where: "Reports",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Policy monitoring",
        meaning: "Uses current, approved definitions.",
        where: "Reports",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Breakdowns",
        meaning:
          "By traveler, guest or scheduled ride, where the report offers it.",
        where: "Reports",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Data freshness",
        meaning: "Each report shows when it was last refreshed.",
        where: "Reports",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Fixing issues",
        meaning:
          "Reports can flag problems. Fixes happen in the right tool.",
        where: "Owning product area",
        whereType: "orange",
        whereHref: "/business-support",
      },
    ],
    chips: [
      {
        type: "Reporting help",
        title: "Choosing the right report",
        status: "Current",
        href: "#finance-tools",
      },
      {
        type: "Explainer",
        title: "Why reports can differ from statements",
        status: "Current",
        href: "#financial-records",
      },
    ],
  },
  {
    id: "export-reconcile",
    name: "Export & reconcile",
    title: "Export & reconcile",
    subtitle: "Compare your Zoiko Rides records with your own accounts.",
    rows: [
      {
        topic: "What you can export",
        meaning: "Formats and scopes are listed in billing.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Why reconcile",
        meaning:
          "To check our documents against your accounting and payment records.",
        where: "Your statement",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "A mismatch",
        meaning:
          "Goes to the reconciliation process. Values are never netted or edited.",
        where: "Discrepancy guide",
        whereType: "orange",
        whereHref: "#find-right-place",
      },
      {
        topic: "Accounting software",
        meaning: "Ask support which integrations are available.",
        where: "Business support",
        whereType: "orange",
        whereHref: "/business-support",
      },
      {
        topic: "Records",
        meaning: "Exports and corrections keep their version history.",
        where: "Billing & statements",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
    ],
    chips: [
      {
        type: "Checklist",
        title: "Monthly reconciliation checklist",
        status: "Current",
        href: "#find-right-place",
      },
      {
        type: "Guide",
        title: "Exporting billing data",
        status: "Current",
        href: "/create-business-account",
      },
    ],
  },
  {
    id: "resolve-discrepancy",
    name: "Resolve a discrepancy",
    title: "Resolve a discrepancy",
    subtitle: "Find who can fix what doesn’t match.",
    actionButton: {
      text: "Find the right route",
      href: "#find-right-place",
    },
    rows: [
      {
        topic: "Trip price or quote",
        meaning: "Check the booking or receipt, then contact support.",
        where: "Booking & receipt",
        whereType: "blue",
        whereHref: "/book-manage-travel",
      },
      {
        topic: "Wrong cost center",
        meaning: "Fix it in your cost tools.",
        where: "Cost centers & budgets",
        whereType: "blue",
        whereHref: "/create-business-account",
      },
      {
        topic: "Statement or invoice",
        meaning: "Billing support.",
        where: "Business support",
        whereType: "orange",
        whereHref: "/business-support",
      },
      {
        topic: "Payment, refund or chargeback",
        meaning: "Payments and finance support.",
        where: "Finance support",
        whereType: "orange",
        whereHref: "/business-support",
      },
      {
        topic: "Our records vs yours",
        meaning: "The reconciliation process.",
        where: "Reconciliation",
        whereType: "orange",
        whereHref: "#find-right-place",
      },
      {
        topic: "Report figure",
        meaning: "Reporting support. Check the statement first.",
        where: "Reporting support",
        whereType: "orange",
        whereHref: "/business-support",
      },
    ],
    chips: [
      {
        type: "Support route",
        title: "Business billing support",
        status: "Current",
        href: "/business-support",
      },
      {
        type: "Guide",
        title: "When figures don’t match",
        status: "Current",
        href: "#find-right-place",
      },
    ],
  },
];

export default function UnderstandOrResolveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTabIdx, setActiveTabIdx] = useState(0);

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

  const activeTab = tabsData[activeTabIdx];

  return (
    <section
      id="understand-resolve"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-[#F5F5F7] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          What are you trying to understand or resolve?
        </h2>

        {/* Tab Switcher Pills Container */}
        <div className="mt-8 overflow-x-auto rounded-t-2xl bg-white p-2 border-b border-gray-200">
          <div className="flex min-w-max items-center gap-1.5">
            {tabsData.map((tab, idx) => {
              const isActive = activeTabIdx === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`min-h-12 rounded-[10px] px-6 py-3 font-['Inter'] text-sm font-semibold transition-all duration-200 sm:text-base ${
                    isActive
                      ? "bg-[#0B1528] text-white shadow-sm"
                      : "text-[#334155] hover:bg-gray-100 hover:text-[#0B1528]"
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="rounded-b-3xl bg-white p-6 shadow-sm border border-t-0 border-gray-200 sm:p-9">
          {/* Header Row of Tab */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-semibold text-[#0B1528] sm:text-3xl">
                {activeTab.title}
              </h3>
              <p className="mt-1 font-['Inter'] text-base text-[#334155]">
                {activeTab.subtitle}
              </p>
            </div>

            {activeTab.actionButton && (
              <a
                href={activeTab.actionButton.href}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#2563EB] px-6 py-2.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8]"
              >
                {activeTab.actionButton.text}
              </a>
            )}
          </div>

          {/* Warning Notice (if present) */}
          {activeTab.warningNotice && (
            <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
              <p className="font-['Inter'] text-sm text-amber-900">
                {activeTab.warningNotice}
              </p>
            </div>
          )}

          {/* Matrix Table */}
          <div className="mt-8 overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Table Header */}
              <div className="grid grid-cols-[240px_1fr_180px] border-b border-orange-200 pb-2.5 sm:grid-cols-[260px_1fr_200px]">
                <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Topic
                </span>
                <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-gray-500">
                  What it means
                </span>
                <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Where it’s handled
                </span>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-gray-100">
                {activeTab.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[240px_1fr_180px] items-center py-4 transition-colors hover:bg-gray-50/50 sm:grid-cols-[260px_1fr_200px]"
                  >
                    <span className="pr-3 font-['Inter'] text-sm font-semibold text-[#0B1528] sm:text-base">
                      {row.topic}
                    </span>
                    <span className="pr-4 font-['Inter'] text-sm text-[#334155] sm:text-base leading-6">
                      {row.meaning}
                    </span>
                    <div>
                      {row.whereHref ? (
                        <Link
                          href={row.whereHref}
                          className={`inline-block rounded-full px-3 py-1 font-['Inter'] text-xs font-semibold transition-transform hover:scale-105 active:scale-95 ${
                            row.whereType === "orange"
                              ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                              : "bg-[#0B1528] text-white hover:bg-blue-900"
                          }`}
                        >
                          {row.where}
                        </Link>
                      ) : (
                        <span
                          className={`inline-block rounded-full px-3 py-1 font-['Inter'] text-xs font-semibold ${
                            row.whereType === "orange"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-[#0B1528] text-white"
                          }`}
                        >
                          {row.where}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Chips */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-6">
            {activeTab.chips.map((chip, idx) => (
              <Link
                key={idx}
                href={chip.href || "/business-solutions"}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-sm"
              >
                <span className="rounded-full bg-white px-2 py-0.5 font-['Inter'] text-xs font-semibold text-gray-600 shadow-2xs">
                  {chip.type}
                </span>
                <span className="font-['Inter'] text-sm font-semibold text-[#0B1528] group-hover:text-[#2563EB] transition-colors">
                  {chip.title}
                </span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-['Inter'] text-xs font-semibold text-emerald-700">
                  {chip.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
