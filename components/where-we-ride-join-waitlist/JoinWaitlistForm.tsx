"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function JoinWaitlistForm() {
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="join-waitlist" className="w-full bg-white px-6 pb-16 pt-32">
      <div className="mx-auto flex w-full max-w-[978px] flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[64px] text-gray-800 md:text-4xl">
            Join the waitlist
          </h2>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="w-full rounded-2xl outline outline-1 outline-offset-[-1px] outline-gray-200"
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-4 p-12 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <svg
                  className="size-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-gray-900">
                Interest received
              </h3>
              <p className="max-w-[420px] font-['Inter'] text-sm text-gray-500">
                Thank you. We&apos;ve recorded your interest and will use{" "}
                {email || "your email"} to contact you about relevant
                availability in {area || "your area"}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col items-start gap-8 p-6 md:p-12"
            >
              {/* Email address */}
              <div className="flex w-full flex-col items-start gap-1.5">
                <label
                  htmlFor="waitlist-email"
                  className="flex items-baseline gap-1 font-['Space_Grotesk'] text-base font-semibold leading-6 text-gray-900"
                >
                  Email address
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-red-600">
                    *
                  </span>
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full rounded-lg bg-white px-6 py-4 font-['Inter'] text-base font-normal text-gray-900 outline outline-1 outline-offset-[-1px] outline-gray-200 placeholder:text-gray-500 focus:outline-[#2457FF]"
                />
                <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                  We&apos;ll use this to contact you about relevant availability
                </p>
              </div>

              {/* Area of interest */}
              <div className="flex w-full flex-col items-start gap-1.5">
                <label
                  htmlFor="waitlist-area"
                  className="flex items-baseline gap-1 font-['Space_Grotesk'] text-base font-semibold leading-6 text-gray-900"
                >
                  Area of interest
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-red-600">
                    *
                  </span>
                </label>
                <input
                  id="waitlist-area"
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="City, state or postal code"
                  className="w-full rounded-lg bg-white px-6 py-4 font-['Inter'] text-base font-normal text-gray-900 outline outline-1 outline-offset-[-1px] outline-gray-200 placeholder:text-gray-500 focus:outline-[#2457FF]"
                />
                <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                  Tell us where you&apos;re interested in riding
                </p>
              </div>

              {/* Marketing opt-in & privacy notice */}
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-start gap-6 rounded-lg bg-gray-100 p-6">
                  <input
                    id="waitlist-optin"
                    type="checkbox"
                    checked={optIn}
                    onChange={(e) => setOptIn(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-xs border border-neutral-500 bg-white checked:border-blue-600 checked:bg-blue-600"
                  />
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="waitlist-optin"
                      className="cursor-pointer font-['Space_Grotesk'] text-base font-semibold leading-6 text-gray-900"
                    >
                      Send me updates about Zoiko Rides news and offers
                    </label>
                    <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                      This is optional and separate from your interest request.
                      You can change this anytime.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start rounded-lg border-l-8 border-[#FFB100] bg-[#FFB100]/10 px-6 py-6">
                  <p className="font-['Inter'] text-sm leading-6 text-gray-900">
                    <span className="font-bold">Your privacy matters:</span> We
                    collect only the information needed for this interest
                    request. See our{" "}
                    <a
                      href="/legal/privacy"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      privacy policy
                    </a>{" "}
                    for details on how we handle your data and your rights.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-12 py-6 font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#2457FF]/90 disabled:opacity-70"
              >
                {isSubmitting ? "Joining..." : "Join waitlist"}
              </button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
