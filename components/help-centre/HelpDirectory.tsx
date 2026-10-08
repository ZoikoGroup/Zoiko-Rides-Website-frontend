"use client";

import Link from "next/link";
import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { HELP_TOPICS } from "./helpTopics";
import { HelpTopicModal } from "./HelpTopicModal";

const columns = [
  {
    title: "Rides",
    iconSrc: "/images/help-centre/SVG (7).svg",
    highlight: false,
    links: [
      { label: "Requesting a ride", href: "/get-a-ride" },
      { label: "Ride options", href: "/ride-options" },
      { label: "Scheduling", href: "/schedule-ride" },
      { label: "Airport rides", href: "/airport-rides" },
      { label: "Ride issues", href: "/rider-support" },
      { label: "Driver issues", href: "/report-an-issue" },
      { label: "Trip receipts", href: "/payments" },
    ],
  },
  {
    title: "Payments",
    iconSrc: "/images/help-centre/SVG (10).svg",
    highlight: false,
    links: [
      { label: "Payment methods", href: "/payments" },
      { label: "Fare & pricing", href: "/rides-fare-quote-guide" },
      { label: "Failed payments", href: "/payments" },
      { label: "Pending charges", href: "/payments" },
      { label: "Refunds", href: "/payments" },
      { label: "Unknown charges", href: "/payments" },
      { label: "Receipts", href: "/payments" },
    ],
  },
  {
    title: "Account & App",
    iconSrc: "/images/help-centre/SVG (11).svg",
    highlight: false,
    links: [
      { label: "Sign in", href: "#account-help" },
      { label: "Account settings", href: "#account-help" },
      { label: "Phone/email changes", href: "#account-help" },
      { label: "App problems", href: "#account-help" },
      { label: "Notifications", href: "#account-help" },
      { label: "Privacy", href: "/privacy-policy" },
    ],
  },
  {
    title: "Accessibility",
    iconSrc: "/images/help-centre/SVG (9).svg",
    highlight: false,
    links: [
      { label: "Accessibility options", href: "/accessibility" },
      { label: "Requesting assistance", href: "/accessibility" },
      { label: "Accessibility issues", href: "/accessibility" },
    ],
  },
  {
    title: "Lost Items",
    iconSrc: "/images/help-centre/SVG (12).svg",
    highlight: false,
    links: [
      { label: "Report a lost item", href: "/lost-item" },
      { label: "Recovery flow", href: "/lost-item" },
      { label: "Lost phone", href: "/lost-item" },
    ],
  },
  {
    title: "Driving",
    iconSrc: "/images/help-centre/SVG (13).svg",
    highlight: false,
    links: [
      { label: "Driver app", href: "/driver-resource-drive-app" },
      { label: "Driver support", href: "/driver-resources-account" },
      { label: "Trip issues", href: "/report-an-issue" },
      { label: "Vehicle-related help", href: "/vehicle-requirements" },
    ],
  },
  {
    title: "Safety",
    iconSrc: "/images/help-centre/SVG (14).svg",
    highlight: true,
    links: [
      { label: "Safety features", href: "/safety" },
      { label: "Report a safety issue", href: "/report-an-issue" },
      { label: "Emergency help", href: "/report-an-issue" },
    ],
  },
];

const allLinks = columns.flatMap((column) => column.links);
const hrefFor = (label: string) =>
  allLinks.find((link) => link.label === label)?.href ?? "/help-center";
const iconFor = (category: string) =>
  columns.find((column) => column.title === category)?.iconSrc;

const linkClass =
  "flex w-full items-center justify-between gap-3 rounded-lg px-0.5 py-2 text-left text-sm text-gray-600 font-['Inter'] transition-colors hover:bg-indigo-50/60 hover:text-zinc-900";

function Chevron() {
  return (
    <img src="/images/help-centre/SVG (8).svg" alt="" className="size-3.5 shrink-0" />
  );
}

export function HelpDirectory() {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const topic = activeTopic ? HELP_TOPICS[activeTopic] : null;

  const openRelated = (label: string) => {
    if (!HELP_TOPICS[label]) return false;
    setActiveTopic(label);
    return true;
  };

  return (
    <section
      id="directory"
      className="w-full bg-stone-100 px-6 py-20 sm:px-12 lg:px-16 xl:px-36 scroll-mt-20"
    >
      <ScrollReveal className="mx-auto mb-12 flex max-w-[640px] flex-col items-center gap-3 pt-[2.5px] text-center">
        <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
          Full directory
        </p>
        <h2 className="text-3xl font-bold leading-[54.4px] text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
          Browse all help topics
        </h2>
        <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
          Select any topic for a quick summary of what it covers, then continue if you need the full
          {" "}<br className="hidden xl:inline" />
          detail.
        </p>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {columns.map((column, index) => {
          return (
            <ScrollReveal
              key={column.title}
              delay={0.04 * (index % 3)}
              className={
                column.highlight
                  ? "rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#ffcda6] bg-[#faf9f7] p-6"
                  : "rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-6"
              }
            >
              <div
                className={`mb-3.5 flex size-9 items-center justify-center rounded-[10px] ${
                  column.highlight
                    ? "bg-[#ffe6d3]"
                    : "bg-indigo-50"
                }`}
              >
                <img
                  src={column.iconSrc}
                  alt={column.title}
                  className="size-4"
                />
              </div>
              <h3
                className={`mb-3.5 text-base font-bold uppercase leading-6 tracking-wide font-['Inter'] ${
                  column.highlight
                    ? "text-[#c9601c]"
                    : "text-zinc-900"
                }`}
              >
                {column.title}
              </h3>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {HELP_TOPICS[link.label] ? (
                      <button
                        type="button"
                        onClick={() => setActiveTopic(link.label)}
                        aria-haspopup="dialog"
                        className={linkClass}
                      >
                        <span>{link.label}</span>
                        <Chevron />
                      </button>
                    ) : (
                      <Link href={link.href} className={linkClass}>
                        <span>{link.label}</span>
                        <Chevron />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          );
        })}
      </div>

      <HelpTopicModal
        key={activeTopic ?? "closed"}
        topic={topic}
        iconSrc={topic ? iconFor(topic.category) : undefined}
        onSelectRelated={openRelated}
        relatedHref={hrefFor}
        onClose={() => setActiveTopic(null)}
      />
    </section>
  );
}
