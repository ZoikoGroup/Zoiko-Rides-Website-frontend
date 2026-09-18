"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AlertTriangle, ShieldCheck, CheckCircle2 } from "lucide-react";

export function AccessibilityStatementReportBarrierSection() {
  const [surface, setSurface] = useState("The app or website");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="report-barrier" className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12">
          {/* Left Column: Heading & Urgent Safety Card */}
          <div className="w-full lg:w-[480px] shrink-0 flex flex-col justify-start items-start gap-7">
            <ScrollReveal>
              <div className="flex flex-col justify-start items-start gap-3">
                <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                  Report a barrier
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-8">
                  Get accessibility help
                </h2>
              </div>
            </ScrollReveal>

            {/* Orange Urgent Card */}
            <ScrollReveal delay={0.08} className="w-full">
              <div className="w-full p-6 bg-orange-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-orange-200 flex flex-col justify-center items-start gap-4 shadow-sm">
                <div className="size-10 bg-white rounded-xl flex justify-center items-center text-amber-700 shadow-xs shrink-0">
                  <img src="/images/acc-stmt/SVG.svg" className="size-5 " />
                </div>
                <div className="flex flex-col justify-start items-start gap-1.5">
                  <h3 className="text-zinc-900 text-lg font-bold font-['Space_Grotesk'] leading-6">
                    This is urgent, or about my immediate safety
                  </h3>
                  <p className="text-gray-600 text-xs font-normal font-['Inter'] leading-5">
                    Use Safety instead — it&apos;s a separate, higher-priority route and won&apos;t wait behind general feedback.
                  </p>
                </div>
                <Link
                  href="/safety"
                  className="px-6 py-3 bg-white rounded-full outline outline-2 outline-offset-[-2px] outline-orange-500 inline-flex justify-start items-center gap-2 hover:bg-orange-50 transition-colors shadow-xs"
                >
                  <span className="size-2 bg-orange-500 rounded-sm shrink-0" />
                  <span className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
                    Urgent Safety
                  </span>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Intake Form Card */}
          <ScrollReveal delay={0.12} className="w-full max-w-[600px]">
            <div className="w-full p-6 sm:p-8 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-start items-start gap-5 shadow-sm">
              {/* Top Banner */}
              <div className="w-full p-3.5 bg-indigo-50 rounded-[10px] flex items-start gap-2.5">
                <ShieldCheck className="size-4 text-blue-800 shrink-0 mt-0.5" />
                <p className="text-blue-800 text-xs font-normal font-['Inter'] leading-5">
                  This goes to accessibility intake only — never to marketing or standard analytics. Only share what&apos;s needed to understand the barrier.
                </p>
              </div>

              {submitted ? (
                <div className="w-full py-10 flex flex-col items-center justify-center text-center gap-3">
                  <div className="size-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <CheckCircle2 className="size-6 text-blue-600" />
                  </div>
                  <h3 className="text-zinc-900 text-lg font-bold font-['Space_Grotesk']">
                    Thank you for your report
                  </h3>
                  <p className="text-gray-600 text-xs font-normal font-['Inter'] leading-5 max-w-sm">
                    Our accessibility team reviews every submission and incorporates findings directly into our continuous improvement backlog.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDescription("");
                      setEmail("");
                    }}
                    className="mt-2 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    Submit another report
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                  {/* Field 1 */}
                  <div className="w-full flex flex-col gap-2">
                    <label
                      htmlFor="surface-select"
                      className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-5"
                    >
                      Where did this happen?
                    </label>
                    <select
                      id="surface-select"
                      value={surface}
                      onChange={(e) => setSurface(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-100 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 text-zinc-900 text-sm font-normal font-['Inter'] focus:outline-blue-600 focus:bg-white transition-colors cursor-pointer"
                    >
                      <option value="The app or website">The app or website</option>
                      <option value="Mobile App (iOS)">Mobile App (iOS)</option>
                      <option value="Mobile App (Android)">Mobile App (Android)</option>
                      <option value="Website & Web Booking">Website &amp; Web Booking</option>
                      <option value="Pickup & In-Ride Experience">Pickup &amp; In-Ride Experience</option>
                      <option value="Driver App">Driver App</option>
                    </select>
                  </div>

                  {/* Field 2 */}
                  <div className="w-full flex flex-col gap-1.5">
                    <label
                      htmlFor="barrier-description"
                      className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-5"
                    >
                      What happened?
                    </label>
                    <textarea
                      id="barrier-description"
                      rows={3}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the barrier — what you were trying to do, and what got in the way."
                      className="w-full min-h-[96px] p-3.5 bg-white rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 text-zinc-900 text-sm placeholder:text-neutral-400 font-['Inter'] focus:outline-blue-600 focus:ring-1 focus:ring-blue-600 resize-y"
                    />
                    <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5">
                      Please don&apos;t include medical or diagnosis details — we only need what&apos;s relevant to fixing the barrier.
                    </p>
                  </div>

                  {/* Field 3 */}
                  <div className="w-full flex flex-col gap-1.5">
                    <label
                      htmlFor="barrier-email"
                      className="text-zinc-900 text-sm font-semibold font-['Inter'] leading-5"
                    >
                      Email (optional, only if you&apos;d like a reply)
                    </label>
                    <input
                      id="barrier-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full p-3.5 bg-white rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 text-zinc-900 text-sm placeholder:text-neutral-400 font-['Inter'] focus:outline-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-bold font-['Inter'] rounded-full cursor-pointer shadow-sm text-center"
                  >
                    Submit report
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
