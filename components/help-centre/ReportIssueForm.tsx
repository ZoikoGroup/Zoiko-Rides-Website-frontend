"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const topics = [
  "Ride issue",
  "Payment issue",
  "Lost item",
  "Account or app",
  "Accessibility",
  "Something else",
];

export function ReportIssueForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"form" | "failed" | "unavailable">(
    "form"
  );

  return (
    <section
      id="report-issue"
      className="w-full bg-[#0C1323] px-6 py-20 sm:px-12 lg:px-16 xl:px-36 bg-cover bg-center bg-no-repeat scroll-mt-20"
      style={{
        backgroundImage:
          "url('/images/help-centre/SUPPORT STATUS.png')",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8">
        <ScrollReveal className="flex max-w-[640px] flex-col items-center gap-5 pt-[3px] text-center">
          <p className="text-xs font-bold uppercase leading-4 tracking-wide text-indigo-300 font-['Inter']">
            SUPPORT STATUS
          </p>
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold leading-10 text-white font-['Space_Grotesk'] sm:text-4xl">
              Report an issue
            </h2>
            <p className="text-base font-normal leading-6 text-[#B7B9C8] font-['Inter']">
              Tell us what happened. You&apos;ll see a clear status the whole way through, with retry
              {" "}<br className="hidden xl:inline" />
              options if anything goes wrong.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="w-full max-w-[640px] rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-8"
        >
          {status === "form" && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="issue-topic"
                  className="text-sm font-semibold text-zinc-700 font-['Inter']"
                >
                  What&apos;s this about?
                </label>
                <select
                  id="issue-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  suppressHydrationWarning
                  className="rounded-[10px] border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 outline-none font-['Inter'] focus:border-blue-600"
                >
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2 pb-1">
                <label
                  htmlFor="issue-details"
                  className="text-sm font-semibold text-zinc-700 font-['Inter']"
                >
                  Describe what happened
                </label>
                <textarea
                  id="issue-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="A few details help us route this correctly"
                  suppressHydrationWarning
                  className="min-h-28 rounded-[10px] border border-stone-200 bg-white px-3.5 py-3 text-sm font-medium text-zinc-900 outline-none font-['Inter'] placeholder:text-neutral-500 focus:border-blue-600"
                />
              </div>

              <button
                type="button"
                onClick={() => setStatus("failed")}
                suppressHydrationWarning
                className="rounded-[999px] bg-blue-600 px-7 py-3.5 text-center text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
              >
                Submit report
              </button>
            </div>
          )}

          {status === "failed" && (
            <div className="flex flex-col gap-5">
              <p className="text-lg font-semibold text-zinc-900 font-['Space_Grotesk']">
                Something went wrong
              </p>
              <p className="text-base leading-6 text-gray-600 font-['Inter']">
                We couldn&apos;t submit your report just now. Your details are
                still here — you can retry right away.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setStatus("form")}
                  suppressHydrationWarning
                  className="rounded-[999px] bg-blue-600 px-7 py-3.5 text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
                >
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => setStatus("unavailable")}
                  suppressHydrationWarning
                  className="rounded-[999px] border border-stone-200 px-6 py-3 text-base font-semibold text-zinc-900 font-['Inter']"
                >
                  Preview unavailable
                </button>
              </div>
            </div>
          )}

          {status === "unavailable" && (
            <div className="flex flex-col gap-5">
              <p className="text-lg font-semibold text-zinc-900 font-['Space_Grotesk']">
                Support is temporarily unavailable
              </p>
              <p className="text-base leading-6 text-gray-600 font-['Inter']">
                We&apos;re restoring the service. Please try again shortly —
                urgent safety issues should always use the{" "}
                <Link
                  href="/report-an-issue"
                  className="font-semibold text-blue-600 underline hover:text-blue-700"
                >
                  safety flow
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={() => setStatus("form")}
                suppressHydrationWarning
                className="self-start rounded-[999px] border border-stone-200 px-6 py-3 text-base font-semibold text-zinc-900 font-['Inter']"
              >
                Back to form
              </button>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3.5 border-t border-stone-100 pt-5">
            <span className="text-xs text-zinc-500 font-['Inter']">
              Preview other states:
            </span>
            <button
              type="button"
              onClick={() => setStatus("failed")}
              suppressHydrationWarning
              className="text-sm font-semibold text-blue-600 underline font-['Inter']"
            >
              Failed
            </button>
            <button
              type="button"
              onClick={() => setStatus("unavailable")}
              suppressHydrationWarning
              className="text-sm font-semibold text-blue-600 underline font-['Inter']"
            >
              Unavailable
            </button>
            <button
              type="button"
              onClick={() => setStatus("form")}
              suppressHydrationWarning
              className="text-sm font-semibold text-blue-600 underline font-['Inter']"
            >
              Back to form
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
