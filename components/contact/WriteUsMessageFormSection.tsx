"use client";

import { useState } from "react";
import Image from "next/image";
import { Shield, Paperclip, ChevronDown, Link2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function WriteUsMessageFormSection() {
  const [role, setRole] = useState("Rider");
  const [issueCategory, setIssueCategory] = useState("General question");
  const [message, setMessage] = useState("");
  const [linkedContext, setLinkedContext] = useState("");
  const [isLinkingContext, setIsLinkingContext] = useState(false);

  const handleReviewClick = (e: React.FormEvent) => {
    e.preventDefault();
    const confirmationSection = document.getElementById("confirmation-section");
    if (confirmationSection) {
      confirmationSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="message-form" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-36">
        {/* Left Column: Heading, Description & Phone Image */}
        <div className="flex w-full flex-1 flex-col items-start gap-5 pt-1 lg:max-w-[524px]">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            SEND A MESSAGE
          </span>

          <div className="flex flex-col items-start gap-3">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Write us a short message
            </h2>
            <p className="font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
              We collect only what&apos;s needed to route and answer your request. You can optionally link a trip or payment for context — we&apos;ll never show it in the page URL.
            </p>
          </div>

          {/* Side Phone Image */}
          <div className="relative mt-2 h-80 w-full overflow-hidden rounded-2xl shadow-md sm:h-[336px]">
            <Image
              src="/images/contact/A rider checking their phone in the back seat of a car.png"
              alt="Person holding phone with Zoiko app"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 524px"
            />
          </div>
        </div>

        {/* Right Column: Form Container */}
        <div className="w-full flex-1 lg:max-w-[640px]">
          <form
            onSubmit={handleReviewClick}
            className="flex w-full flex-col gap-5 rounded-[20px] border border-stone-200 bg-white p-6 shadow-xs sm:p-9"
          >
            {/* Security Notice Box */}
            <div className="flex items-start gap-2.5 rounded-xl bg-stone-100 px-4 py-3.5">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-blue-800" />
              <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-600">
                Please don&apos;t include passwords, one-time codes, or full card numbers — we&apos;ll never ask for these here.
              </p>
            </div>

            {/* Role Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="role-select" className="font-['Inter'] text-sm font-semibold leading-5 text-zinc-900">
                Role
              </label>
              <div className="relative">
                <select
                  id="role-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full appearance-none rounded-[10px] border border-stone-200 bg-white py-3 pl-4 pr-7 font-['Inter'] text-sm font-normal leading-4 text-zinc-900 outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="Rider">Rider</option>
                  <option value="Driver">Driver</option>
                  <option value="Guest or business user">Guest or business user</option>
                  <option value="Something else">Something else</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-stone-400" />
              </div>
            </div>

            {/* Issue Category Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="category-select" className="font-['Inter'] text-sm font-semibold leading-5 text-zinc-900">
                Issue category
              </label>
              <div className="relative">
                <select
                  id="category-select"
                  value={issueCategory}
                  onChange={(e) => setIssueCategory(e.target.value)}
                  className="w-full appearance-none rounded-[10px] border border-stone-200 bg-white py-3 pl-4 pr-7 font-['Inter'] text-sm font-normal leading-4 text-zinc-900 outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="General question">General question</option>
                  <option value="Ride inquiry">Ride inquiry</option>
                  <option value="Payment or charge">Payment or charge</option>
                  <option value="Account support">Account support</option>
                  <option value="Lost & found">Lost & found</option>
                  <option value="Driver document / vehicle">Driver document / vehicle</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 text-stone-400" />
              </div>
            </div>

            {/* Related Context (Optional) */}
            <div className="flex flex-col gap-2">
              <span className="font-['Inter'] text-sm font-semibold leading-5 text-zinc-900">
                Related context (optional)
              </span>
              {!isLinkingContext ? (
                <button
                  type="button"
                  onClick={() => setIsLinkingContext(true)}
                  className="inline-flex w-fit items-center gap-2.5 rounded-[10px] bg-indigo-50 px-3.5 py-2.5 font-['Inter'] text-sm font-normal leading-5 text-blue-800 transition hover:bg-indigo-100 cursor-pointer"
                >
                  <Link2 className="h-3.5 w-3.5 text-blue-800" />
                  <span>Link a recent trip or payment</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Tue, 9 Sep ride (ZR-84920)"
                    value={linkedContext}
                    onChange={(e) => setLinkedContext(e.target.value)}
                    className="flex-1 rounded-[10px] border border-stone-200 px-3.5 py-2 font-['Inter'] text-sm text-zinc-900 outline-hidden focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setIsLinkingContext(false)}
                    className="font-['Inter'] text-xs text-gray-500 hover:text-zinc-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Your Message Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="user-message" className="font-['Inter'] text-sm font-semibold leading-5 text-zinc-900">
                Your message
              </label>
              <textarea
                id="user-message"
                rows={4}
                maxLength={600}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What can we help with?"
                className="min-h-28 w-full resize-none rounded-[10px] border border-stone-200 bg-white p-3.5 font-['Inter'] text-sm font-normal text-zinc-900 placeholder:text-neutral-500 outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
              <div className="flex justify-end pt-1">
                <span className="font-['Inter'] text-xs font-normal leading-5 text-gray-500">
                  {message.length} / 600
                </span>
              </div>
            </div>

            {/* Attachment Box */}
            <div className="flex flex-col gap-2">
              <span className="font-['Inter'] text-sm font-semibold leading-5 text-zinc-900">
                Attachment
              </span>
              <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-stone-200 bg-stone-100 p-7 text-center">
                <Paperclip className="h-6 w-6 text-gray-500" />
                <h4 className="pt-1.5 font-['Inter'] text-sm font-semibold leading-5 text-gray-600">
                  Attachments aren&apos;t available yet
                </h4>
                <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-500">
                  This will open once upload security review is complete. Please describe the<br className="hidden sm:inline" /> issue in words for now.
                </p>
              </div>
            </div>

            {/* Continue to Review Button */}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-[100px] bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-semibold leading-6 text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-500 active:scale-98 cursor-pointer"
            >
              Continue to review
            </button>
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
}
