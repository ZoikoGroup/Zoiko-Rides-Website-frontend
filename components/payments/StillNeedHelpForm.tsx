"use client";

import { useState } from "react";
import { Upload, ChevronDown } from "lucide-react";

const issueTypes = [
  "Payment method",
  "Payment didn't go through",
  "Charge looks wrong",
  "Pending payment",
  "Unknown charge",
  "Duplicate charge",
  "Refund",
  "Receipt / invoice",
];

export function StillNeedHelpForm() {
  const [issueType, setIssueType] = useState(issueTypes[0]);
  const [ride, setRide] = useState("Tue, 9 Sep · Riverside Mall → Downtown");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="support-form"
      className="w-full bg-white py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        {/* Left column: Image */}
        <div className="w-full lg:w-[48%] overflow-hidden rounded-3xl">
          <img
            src="/images/where-we-ride-airports/A support specialist wearing a headset, assisting a customer.png"
            alt="Customer support specialist assisting with payment"
            className="h-full min-h-[360px] w-full object-cover lg:h-[630px] rounded-3xl"
          />
        </div>

        {/* Right column: Heading & Form */}
        <div className="flex w-full lg:w-[48%] flex-col gap-5 pt-[2.5px]">
          <div className="flex w-full flex-col items-start gap-3">
            <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
              Still need help?
            </p>
            <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
              Still need help?
            </h2>
            <p className="pt-1 text-base font-normal leading-6 text-gray-600 font-['Inter']">
              Tell us what happened and we&apos;ll help you find the right
              solution.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col items-stretch rounded-3xl bg-white px-6 pt-10 pb-9 outline outline-1 outline-offset-[-1px] outline-stone-200 shadow-[0px_24px_48px_-28px_rgba(18,19,28,0.16)] sm:px-9"
          >
          {/* Issue type + ride selectors */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <div className="flex w-full flex-col gap-2 sm:w-60">
              <label
                htmlFor="issue-type"
                className="text-sm font-semibold leading-5 text-zinc-900 font-['Inter']"
              >
                Issue type
              </label>
              <div className="relative">
                <select
                  id="issue-type"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full appearance-none rounded-xl bg-zinc-100 py-3.5 pl-5 pr-8 text-sm font-normal leading-4 text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 focus:outline-blue-600"
                >
                  {issueTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
              </div>
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-60">
              <label
                htmlFor="ride"
                className="text-sm font-semibold leading-5 text-zinc-900 font-['Inter']"
              >
                Ride / transaction
              </label>
              <input
                id="ride"
                type="text"
                value={ride}
                onChange={(e) => setRide(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-5 py-3.5 text-sm font-normal leading-4 text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 focus:outline-blue-600"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2 pb-2 pt-5">
            <label
              htmlFor="description"
              className="text-sm font-semibold leading-5 text-zinc-900 font-['Inter']"
            >
              What happened?
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened and what you were expecting instead."
              rows={4}
              className="min-h-28 w-full rounded-xl bg-white px-3.5 pt-3 pb-20 text-sm font-normal text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 placeholder:text-neutral-500 focus:outline-blue-600"
            />
          </div>

          {/* Upload */}
          <div className="flex flex-col gap-2 py-5">
            <span className="text-sm font-semibold leading-5 text-zinc-900 font-['Inter']">
              Upload supporting document
            </span>
            <label className="flex h-14 cursor-pointer items-center gap-3 rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 px-4">
              <Upload className="size-4 text-gray-500" />
              <span className="text-sm font-normal leading-5 text-gray-500 font-['Inter']">
                Attach a screenshot or document (optional)
              </span>
              <input type="file" className="hidden" />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="self-stretch rounded-[100px] bg-blue-600 px-6 py-3.5 text-center text-base font-bold text-white font-['Inter'] transition-colors hover:bg-blue-700 sm:self-auto"
          >
            {submitted ? "Request received ✓" : "Submit request"}
          </button>

          {submitted && (
            <p className="pt-3 text-sm font-normal leading-5 text-green-800 font-['Inter']">
              Thanks — our support team will get back to you shortly.
            </p>
          )}
        </form>
        </div>
      </div>
    </section>
  );
}
