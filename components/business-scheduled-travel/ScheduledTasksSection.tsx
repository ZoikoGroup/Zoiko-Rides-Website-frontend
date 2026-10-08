"use client";

import Link from "next/link";

interface TaskResource {
  badge: string;
  subBadge?: string;
  isUrgent?: boolean;
  title: string;
  href?: string;
}

interface TaskSpec {
  title: string;
  description: string;
}

interface ScheduledTask {
  id: string;
  number: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  specs: TaskSpec[];
  resources: TaskResource[];
  ctaText: string;
  ctaHref: string;
}

const scheduledTasks: ScheduledTask[] = [
  {
    id: "task-01",
    number: "01",
    tabLabel: "Schedule one ride",
    title: "Schedule one ride",
    subtitle: "Book a single ride ahead of time, like an early airport pickup.",
    specs: [
      {
        title: "Scheduled or on-demand?",
        description:
          "Schedule ahead when timing matters or the ride is outside busy hours.",
      },
      {
        title: "Date, time and pickup",
        description:
          "Know the exact pickup time, address and any pickup instructions.",
      },
      {
        title: "Price",
        description:
          "You’ll see a quote when you book. We don’t publish estimated prices here.",
      },
      {
        title: "Policy",
        description: "Check whether your organization needs to approve it.",
      },
      {
        title: "Accessibility",
        description: "Add assistance or vehicle needs before you book.",
      },
    ],
    resources: [
      {
        badge: "Guide",
        subBadge: "Current",
        title: "Scheduling a single business ride",
        href: "/schedule-ride",
      },
      {
        badge: "Checklist",
        subBadge: "Current",
        title: "Before you schedule a ride",
        href: "/schedule-ride",
      },
      {
        badge: "Product route",
        subBadge: "Sign-in required",
        title: "Scheduled & recurring transport",
        href: "/create-business-account",
      },
    ],
    ctaText: "Schedule a ride",
    ctaHref: "/schedule-ride",
  },
  {
    id: "task-02",
    number: "02",
    tabLabel: "Set up recurring rides",
    title: "Set up recurring rides",
    subtitle:
      "Repeat the same ride on a regular pattern, like a daily commute.",
    specs: [
      {
        title: "Repeat pattern",
        description:
          "Choose how often the ride repeats. Available patterns are shown in the product.",
      },
      {
        title: "Start and end",
        description: "Set when the series begins and ends in the product.",
      },
      {
        title: "Same passengers",
        description:
          "Keep the same traveler or guest on each ride where supported.",
      },
      {
        title: "Same route",
        description: "Use one regular route, like home to office.",
      },
      {
        title: "Skipped dates",
        description:
          "One-off changes are possible only where the product supports them.",
      },
      {
        title: "Capacity",
        description: "Each ride’s capacity is confirmed in the product, not here.",
      },
    ],
    resources: [
      {
        badge: "Guide",
        subBadge: "Current",
        title: "Setting up a recurring commute",
        href: "/business-employee-travel",
      },
      {
        badge: "Explainer",
        subBadge: "Current",
        title: "How capacity is planned for repeat rides",
        href: "/business-solutions",
      },
      {
        badge: "Product route",
        subBadge: "Sign-in required",
        title: "Create a recurring schedule",
        href: "/create-business-account",
      },
    ],
    ctaText: "Set up a series",
    ctaHref: "/create-business-account",
  },
  {
    id: "task-03",
    number: "03",
    tabLabel: "Manage an existing schedule",
    title: "Manage an existing schedule",
    subtitle: "Check upcoming rides and keep a series on track.",
    specs: [
      {
        title: "Find your schedule",
        description: "Sign in to see your schedules and their rides.",
      },
      {
        title: "Upcoming rides",
        description:
          "Each ride’s current status is shown in the schedule view.",
      },
      {
        title: "Driver assignment",
        description: "Assignment details appear there, not on this page.",
      },
      {
        title: "Series health",
        description: "Your schedule view shows if anything needs attention.",
      },
      {
        title: "Who can manage it",
        description:
          "Depends on your role and any delegation set up for you.",
      },
    ],
    resources: [
      {
        badge: "Guide",
        subBadge: "Current",
        title: "Viewing and managing schedules",
        href: "/book-manage-travel",
      },
      {
        badge: "Explainer",
        subBadge: "Current",
        title: "Who can manage a schedule",
        href: "/business-people-delegates",
      },
      {
        badge: "Product route",
        subBadge: "Sign-in required",
        title: "Your schedules",
        href: "/create-business-account",
      },
    ],
    ctaText: "Manage schedules",
    ctaHref: "/create-business-account",
  },
  {
    id: "task-04",
    number: "04",
    tabLabel: "Change or cancel",
    title: "Change or cancel",
    subtitle: "Update one ride or the whole series, without losing records.",
    specs: [
      {
        title: "One ride",
        description:
          "Changes a single occurrence. The rest of the series stays the same.",
      },
      {
        title: "Whole series",
        description:
          "Affects all future rides and needs extra confirmation.",
      },
      {
        title: "Route or time",
        description:
          "Depends on current status, policy, capacity and your market.",
      },
      {
        title: "Cancelling",
        description: "Your current policy decides any fees or deadlines.",
      },
      {
        title: "Rebooking",
        description: "The original booking record is always kept.",
      },
    ],
    resources: [
      {
        badge: "Guide",
        subBadge: "Current",
        title: "Changing one ride vs a whole series",
        href: "/book-manage-travel",
      },
      {
        badge: "Explainer",
        subBadge: "Current",
        title: "Cancellation and your travel policy",
        href: "/policies-approvals",
      },
      {
        badge: "Product route",
        subBadge: "Sign-in required",
        title: "Change or cancel a schedule",
        href: "/create-business-account",
      },
    ],
    ctaText: "Change a schedule",
    ctaHref: "/create-business-account",
  },
  {
    id: "task-05",
    number: "05",
    tabLabel: "Handle a problem or exception",
    title: "Handle a problem or exception",
    subtitle: "Know what to do when a scheduled ride doesn’t go to plan.",
    specs: [
      {
        title: "Still pending",
        description:
          "The ride isn’t fully confirmed. Check its status after signing in.",
      },
      {
        title: "Reassigned",
        description: "A different driver or vehicle may take over.",
      },
      {
        title: "At risk",
        description: "Go to your trip details or contact support.",
      },
      {
        title: "Canceled or failed",
        description: "See rebooking options. The original record stays.",
      },
      {
        title: "Safety issue",
        description: "Use safety help straight away, not schedule support.",
      },
    ],
    resources: [
      {
        badge: "Guide",
        subBadge: "Current",
        title: "When a scheduled ride is at risk",
        href: "/report-an-issue",
      },
      {
        badge: "Support route",
        subBadge: "Current",
        title: "Business travel support",
        href: "/business-support",
      },
      {
        badge: "Safety route",
        subBadge: "Urgent help",
        isUrgent: true,
        title: "Safety help",
        href: "/rider-safety",
      },
    ],
    ctaText: "Get support",
    ctaHref: "/business-support",
  },
];

export default function ScheduledTasksSection() {
  const scrollToTask = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="tasks-section"
      className="w-full scroll-mt-20 bg-[#0B1328] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-20"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <div className="mb-10 max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-white sm:text-4xl">
            What are you trying to do?
          </h2>
        </div>

        {/* 5 Task Blocks Stacked */}
        <div className="flex flex-col gap-12 sm:gap-14">
          {scheduledTasks.map((task, activeIdx) => (
            <div key={task.id} id={task.id} className="flex flex-col scroll-mt-24 shadow-2xl">
              
              {/* Tab Header Strip */}
              <div className="overflow-x-auto rounded-t-2xl border-t border-x border-[#1E3A5F]/40 bg-[#0B1426]">
                <div className="grid min-w-[720px] grid-cols-5 divide-x divide-[#1E3A5F]/40">
                  {scheduledTasks.map((tab, idx) => {
                    const isActive = idx === activeIdx;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => scrollToTask(tab.id)}
                        className={`flex flex-col justify-start p-4 sm:p-5 text-left transition-colors ${
                          isActive
                            ? "bg-[#2457FF] text-white shadow-inner"
                            : "bg-[#0B1426] text-slate-400 hover:bg-[#13223f] hover:text-white"
                        }`}
                      >
                        <span
                          className={`font-['Space_Grotesk'] text-xs font-semibold ${
                            isActive ? "text-blue-100" : "text-slate-400"
                          }`}
                        >
                          {tab.number}
                        </span>
                        <span
                          className={`mt-1 font-['Inter'] text-sm leading-tight ${
                            isActive
                              ? "font-semibold text-white"
                              : "font-normal text-slate-300"
                          }`}
                        >
                          {tab.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Task Content Card */}
              <div className="grid grid-cols-1 gap-8 rounded-b-2xl sm:rounded-b-3xl bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                
                {/* Left Specs Column (7 cols) */}
                <div className="flex flex-col lg:col-span-7">
                  <h3 className="font-['Space_Grotesk'] text-2xl font-semibold text-[#0B1528] sm:text-3xl">
                    {task.title}
                  </h3>
                  <p className="mt-2 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                    {task.subtitle}
                  </p>

                  {/* 2-column Grid of Spec Cards */}
                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {task.specs.map((spec) => (
                      <div
                        key={spec.title}
                        className="flex flex-col justify-start rounded-2xl bg-[#F4F6F8] p-4 sm:p-5 transition-colors hover:bg-[#ECEFF3]"
                      >
                        <span className="font-['Inter'] text-sm font-bold text-[#0B1528]">
                          {spec.title}
                        </span>
                        <p className="mt-1 font-['Inter'] text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                          {spec.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Resources & CTA Column (5 cols) */}
                <div className="flex flex-col justify-between pt-1 lg:col-span-5">
                  <div>
                    <span className="font-['Inter'] text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#64748B] block mb-3.5">
                      RESOURCES
                    </span>

                    <div className="flex flex-col gap-3">
                      {task.resources.map((res) => {
                        const cardContent = (
                          <div
                            key={res.title}
                            className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-all hover:border-gray-300"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-['Inter'] text-xs font-medium text-[#475569]">
                                {res.badge}
                              </span>
                              {res.subBadge && (
                                <span
                                  className={`rounded-full px-2.5 py-0.5 font-['Inter'] text-[11px] font-semibold ${
                                    res.isUrgent
                                      ? "bg-red-50 text-red-600 border border-red-100"
                                      : res.subBadge === "Sign-in required"
                                      ? "bg-blue-50 text-[#2457FF] border border-blue-100"
                                      : "bg-[#E6F4EA] text-[#137333] border border-emerald-100"
                                  }`}
                                >
                                  {res.subBadge}
                                </span>
                              )}
                            </div>
                            <span className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-[#0B1528] leading-snug">
                              {res.title}
                            </span>
                          </div>
                        );

                        if (res.href) {
                          return (
                            <Link key={res.title} href={res.href} className="block">
                              {cardContent}
                            </Link>
                          );
                        }

                        return cardContent;
                      })}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <div className="mt-8">
                    <Link
                      href={task.ctaHref}
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#2457FF] px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
                    >
                      {task.ctaText}
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
