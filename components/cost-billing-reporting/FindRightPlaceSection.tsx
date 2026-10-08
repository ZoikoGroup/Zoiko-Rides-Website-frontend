"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, CheckCircle2 } from "lucide-react";

interface IssueItem {
  id: string;
  num: number;
  title: string;
  description: string;
  handledBy: string;
  btnText: string;
  btnHref: string;
}

const issueList: IssueItem[] = [
  {
    id: "trip-price",
    num: 1,
    title: "Trip price or quote",
    description:
      "Start with the booking or receipt for the trip. If it still looks wrong, contact support with the trip details.",
    handledBy: "Booking, receipt and support",
    btnText: "Open your trips",
    btnHref: "/create-business-account",
  },
  {
    id: "cost-center",
    num: 2,
    title: "Cost center allocation",
    description:
      "A trip was charged to the wrong cost center. This is fixed in your cost tools.",
    handledBy: "Cost centers & budgets",
    btnText: "Open cost centers",
    btnHref: "/create-business-account",
  },
  {
    id: "statement-invoice",
    num: 3,
    title: "Statement or invoice",
    description:
      "Billing support can review the document. Statements aren’t edited directly.",
    handledBy: "Business billing support",
    btnText: "Contact billing support",
    btnHref: "/business-support",
  },
  {
    id: "payment-refund",
    num: 4,
    title: "Payment, refund or chargeback",
    description: "Payments and finance operations handle this.",
    handledBy: "Finance support",
    btnText: "Contact finance support",
    btnHref: "/business-support",
  },
  {
    id: "ledger-reconciliation",
    num: 5,
    title: "Ledger or reconciliation mismatch",
    description:
      "Your records and ours don’t agree. The reconciliation process compares them properly.",
    handledBy: "Reconciliation process",
    btnText: "Start reconciliation",
    btnHref: "/business-support",
  },
  {
    id: "report-figure",
    num: 6,
    title: "Report figure",
    description:
      "Reports are summaries, so check the statement first. If the report still looks wrong, contact reporting support.",
    handledBy: "Reporting support",
    btnText: "Contact reporting support",
    btnHref: "/business-support",
  },
];

export default function FindRightPlaceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedIssueId, setSelectedIssueId] = useState<string>("all");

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

  const displayedIssues =
    selectedIssueId === "all"
      ? issueList
      : issueList.filter((item) => item.id === selectedIssueId);

  return (
    <section
      id="find-right-place"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-[#F5F5F7] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-col items-center gap-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Find the right place to
            <br />
            sort it out
          </h2>
          <p className="mt-3 max-w-[600px] font-['Inter'] text-base leading-7 text-[#334155]">
            Pick what looks wrong. We’ll show where it’s handled.
          </p>
        </div>

        {/* Dropdown Selector */}
        <div className="w-full max-w-[460px]">
          <label className="block font-['Inter'] text-sm font-semibold text-[#0B1528]">
            What doesn’t match?
          </label>
          <div className="relative mt-2">
            <select
              value={selectedIssueId}
              onChange={(e) => setSelectedIssueId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-3.5 pl-4 pr-11 font-['Inter'] text-base font-medium text-[#0B1528] shadow-sm outline-none transition-colors focus:border-[#2563EB]"
            >
              <option value="all">Choose an issue (Show all)</option>
              {issueList.map((item) => (
                <option key={item.id} value={item.id}>
                  Issue {item.num}: {item.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>
        </div>

        {/* Issues List Container */}
        <div className="w-full rounded-3xl border border-gray-200 bg-white p-6 shadow-sm divide-y divide-gray-100 sm:p-9">
          {displayedIssues.map((issue) => (
            <div key={issue.id} className="py-7 first:pt-0 last:pb-0">
              <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-gray-400">
                Issue {issue.num} of 6
              </span>

              <h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-[#0B1528] sm:text-3xl">
                {issue.title}
              </h3>

              <p className="mt-2 font-['Inter'] text-base leading-7 text-[#334155]">
                {issue.description}
              </p>

              {/* Handled By Pill */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-gray-100 px-4 py-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                <span className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                  Handled by: {issue.handledBy}
                </span>
              </div>

              {/* Action Button */}
              <div className="mt-5">
                <Link
                  href={issue.btnHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2563EB] px-6 py-3 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] active:scale-95"
                >
                  {issue.btnText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
