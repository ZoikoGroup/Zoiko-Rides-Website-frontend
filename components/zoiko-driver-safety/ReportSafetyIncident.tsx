"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function ReportSafetyIncident() {
  const [dangerResolved, setDangerResolved] = useState<boolean>(true);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="report-incident" className="w-full bg-[#F5F4F1] py-16 px-4 md:px-8 flex justify-center font-sans scroll-mt-20">
      <div className="w-full max-w-6xl flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-10">
          <span className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-3 block">
            NON-EMERGENCY REPORTING
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mb-2">
            Report a safety incident
          </h1>
          <p className="text-sm md:text-base text-neutral-600">
            Only what&apos;s needed to triage your report — never more.
          </p>
        </div>

        {/* Form Container Card */}
        <div className="w-full max-w-2xl bg-white rounded-2xl border border-neutral-200/80 shadow-sm p-6 md:p-10">
          {submitted ? (
            <div className="flex flex-col items-center text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Safety Report Submitted
              </h3>
              <p className="text-sm text-gray-600 max-w-md">
                Your non-emergency safety report has been logged. Our safety operations team will triage the incident and reach out through your approved contact channel.
              </p>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Submit another report
                </button>
                <Link
                  href="#after-reporting"
                  className="px-6 py-2.5 rounded-full bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  See what happens next
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Question 1: Immediate danger */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    Is there immediate danger right now?
                  </label>
                  <span className="text-xs font-medium text-blue-600">
                    Required
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setDangerResolved(true)}
                    className={`px-4 py-2 text-sm font-medium rounded-full border transition-colors ${
                      dangerResolved
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                        : "border-neutral-300 text-neutral-800 bg-white hover:bg-neutral-50"
                    }`}
                  >
                    No, it&apos;s resolved
                  </button>
                  <Link
                    href="#emergency-flow"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border border-[#FFB100] bg-[#FFF3D9] text-[#8A6A00] shadow-sm hover:bg-[#FFE8B8] transition-colors"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Yes — take me to Emergency</span>
                  </Link>
                </div>
              </div>

              {/* Input 1: Incident type */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    Incident type
                  </label>
                  <span className="text-xs font-medium text-blue-600">
                    Required
                  </span>
                </div>
                <input
                  type="text"
                  required
                  placeholder="Select from approved categories"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-200 bg-[#F5F4F1] text-black placeholder-[#9CA0AC] focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
              </div>

              {/* Input 2: Related trip */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    Related trip
                  </label>
                  <span className="text-xs text-neutral-400 font-normal">
                    Optional — off-trip reports are fine
                  </span>
                </div>
                <input
                  type="text"
                  placeholder="Auto-filled if signed in, or leave blank"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-200 bg-[#F5F4F1] text-black placeholder-[#9CA0AC] focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
              </div>

              {/* Input 3: When it happened */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    When it happened
                  </label>
                  <span className="text-xs font-medium text-blue-600">
                    Required
                  </span>
                </div>
                <input
                  type="text"
                  required
                  placeholder="Approximate date and time"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-200 bg-[#F5F4F1] text-black placeholder-[#9CA0AC] focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
              </div>

              {/* Textarea: What happened */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    What happened
                  </label>
                  <span className="text-xs font-medium text-blue-600">
                    Required
                  </span>
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="A concise description is enough."
                  className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-200 bg-[#F5F4F1] text-black placeholder-[#9CA0AC] focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-none"
                />
                <p className="text-xs text-neutral-400 pt-0.5">
                  Please avoid unnecessary medical, legal or third-party sensitive
                  details.
                </p>
              </div>

              {/* Input 4: Follow-up preference */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-neutral-900">
                    Follow-up preference
                  </label>
                  <span className="text-xs text-neutral-400 font-normal">
                    Approved channels only
                  </span>
                </div>
                <input
                  type="text"
                  placeholder="How should we reach you?"
                  className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-200 bg-[#F5F4F1] text-black placeholder-[#9CA0AC] focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                />
                <p className="text-xs text-neutral-400 pt-0.5">
                  We don&apos;t promise a specific response time here.
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  Submit report
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
