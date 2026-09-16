"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function StartConversationFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    country: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="start-conversation" className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            START THE CONVERSATION
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Just the basics, to start
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Five fields, nothing more — no traveler, trip or payment details needed here.
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-[640px] rounded-[20px] border border-slate-200 bg-[#F5F4F1] p-6 shadow-sm sm:p-10">
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-gray-900">
                Enquiry received
              </h3>
              <p className="max-w-[420px] font-sans text-sm text-slate-600">
                Thank you, {formData.name || "there"}. We have received your context and our enterprise team will connect with you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-sm font-semibold text-blue-600 underline hover:text-blue-700 cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Field 1: Name */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="name" className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                    Your name
                  </label>
                  <span className="font-sans text-xs font-bold text-blue-600">Required</span>
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-gray-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              {/* Field 2: Business Email */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="email" className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                    Business email
                  </label>
                  <span className="font-sans text-xs font-bold text-blue-600">Required</span>
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@yourcompany.com"
                  className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-gray-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
                <span className="font-sans text-xs text-slate-500">
                  A personal email works too — we don&apos;t require a corporate domain.
                </span>
              </div>

              {/* Field 3: Organization Name */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="organization" className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                    Organization name
                  </label>
                  <span className="font-sans text-xs font-bold text-blue-600">Required</span>
                </div>
                <input
                  id="organization"
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Your company or organization"
                  className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-gray-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              {/* Field 4: Market / Country */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="country" className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                    Market / country
                  </label>
                  <span className="font-sans text-xs text-slate-500">Optional — helps with routing only</span>
                </div>
                <select
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                >
                  <option value="">Select if relevant</option>
                  <option value="UK">United Kingdom</option>
                  <option value="US">United States</option>
                  <option value="EU">European Union</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="Other">Other region</option>
                </select>
              </div>

              {/* Field 5: Discussion topic / message */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="message" className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                    What would you like to discuss?
                  </label>
                  <span className="font-sans text-xs font-bold text-blue-600">Required</span>
                </div>
                <textarea
                  id="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="A sentence or two is plenty — we'll follow up with the right questions."
                  className="w-full resize-none rounded-[10px] border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-gray-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-blue-600 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 disabled:opacity-70 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Start the conversation"}
              </button>
            </form>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
