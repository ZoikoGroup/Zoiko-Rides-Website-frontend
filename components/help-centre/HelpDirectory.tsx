import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const columns = [
  {
    title: "Rides",
    iconSrc: "/images/help-centre/SVG (9).svg",
    highlight: false,
    links: [
      { label: "Requesting a ride", href: "/get-a-ride" },
      { label: "Ride options", href: "/ride-options" },
      { label: "Scheduling", href: "/schedule-ride" },
      { label: "Airport rides", href: "/where-we-ride/airports" },
      { label: "Ride issues", href: "/rider-support" },
      { label: "Driver issues", href: "/driver-support" },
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
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "Accessibility",
    iconSrc: "/images/help-centre/SVG (7).svg",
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
      { label: "Driver support", href: "/driver-support" },
      { label: "Trip issues", href: "/driver-support" },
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

export function HelpDirectory() {
  return (
    <section
      id="directory"
      className="w-full bg-stone-100 px-6 py-20 sm:px-12 lg:px-36"
    >
      <ScrollReveal className="mx-auto mb-12 flex max-w-[640px] flex-col items-center gap-3 pt-[2.5px] text-center">
        <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
          Full directory
        </p>
        <h2 className="text-3xl font-bold leading-[54.4px] text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
          Browse all help topics
        </h2>
        <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
          Select any topic for a quick summary of what it covers, then continue
          if you need the full<br className="hidden sm:inline" /> detail.
        </p>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {columns.map((column, index) => {
          return (
            <ScrollReveal
              key={column.title}
              delay={0.04 * (index % 4)}
              className={
                column.highlight
                  ? "rounded-[20px] outline outline-1 outline-offset-[-1px] outline-orange-200 bg-stone-50 p-6"
                  : "rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-6"
              }
            >
              <div
                className={`mb-3.5 flex size-9 items-center justify-center rounded-[10px] ${
                  column.highlight
                    ? "bg-orange-100"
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
                    ? "text-amber-700"
                    : "text-zinc-900"
                }`}
              >
                {column.title}
              </h3>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between gap-3 rounded-lg px-0.5 py-2 text-sm text-gray-600 font-['Inter'] transition-colors hover:bg-indigo-50/60 hover:text-zinc-900"
                    >
                      <span>{link.label}</span>
                      <img
                        src="/images/help-centre/SVG (8).svg"
                        alt=""
                        className="size-3.5 opacity-40 shrink-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
