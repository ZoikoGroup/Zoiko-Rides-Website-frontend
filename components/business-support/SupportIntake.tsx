"use client";

import { useEffect, useRef, useState } from "react";
import { Upload, ShieldCheck } from "lucide-react";

export default function SupportIntake() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [reference, setReference] = useState("");
  const [contact, setContact] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F5F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500 font-['Inter']">
            SECURE SUPPORT INTAKE
          </span>

          <h2 className="mt-3.5 text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10 font-['Inter']">
            Only what we actually need
          </h2>
        </div>

        {/* Form Card */}
        <div
          className={`mt-8 rounded-[20px] border border-stone-200 bg-white p-5 transition-all duration-700 sm:mt-10 sm:p-8 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-5">
            {/* Ride / Booking Reference */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="reference"
                className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500 font-['Inter']"
              >
                RIDE OR BOOKING REFERENCE (OPTIONAL)
              </label>

              <input
                id="reference"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. from your trip confirmation"
                className="w-full rounded-[10px] border border-stone-200 bg-white px-4 py-3 text-sm leading-5 text-zinc-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-['Inter']"
              />

              <p className="text-xs font-normal leading-4 text-zinc-500 font-['Inter']">
                Leave blank if this isn&apos;t about a specific trip.
              </p>
            </div>

            {/* Preferred Contact */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact"
                className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500 font-['Inter']"
              >
                PREFERRED CONTACT METHOD
              </label>

              <select
                id="contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className={`w-full appearance-none rounded-[10px] border border-stone-200 bg-white px-4 py-3 text-sm leading-5 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-['Inter'] ${
                  contact ? "text-zinc-900" : "text-gray-400"
                }`}
              >
                <option value="" disabled>
                  Select an approved contact option
                </option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="business-console">
                  Business console
                </option>
              </select>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="description"
                className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500 font-['Inter']"
              >
                TELL US WHAT&apos;S GOING ON
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe the issue — no need to include passwords, codes, or full card numbers."
                rows={4}
                className="w-full resize-y rounded-[10px] border border-stone-200 bg-white px-4 py-3 text-sm leading-5 text-zinc-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-['Inter']"
              />

              <p className="text-xs font-normal leading-4 text-zinc-500 font-['Inter']">
                Please don&apos;t include sensitive personal or payment details
                here.
              </p>
            </div>

            {/* Attachment */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500 font-['Inter']">
                ATTACHMENT (WHERE APPROVED)
              </label>

              <label
                htmlFor="attachment"
                className="flex cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed border-stone-300 bg-white p-5 text-center transition-all hover:border-blue-400 hover:bg-blue-50/30"
              >
                <Upload className="mb-2 h-5 w-5 text-zinc-500" />

                <span className="text-xs font-normal leading-5 text-zinc-500 font-['Inter']">
                  {file
                    ? file.name
                    : "Attach a file — shown only where attachment handling is approved for this category"}
                </span>

                <input
                  id="attachment"
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0];
                    if (selectedFile) {
                      setFile(selectedFile);
                    }
                  }}
                />
              </label>
            </div>

            {/* Privacy Notice */}
            <div className="flex items-start gap-3 rounded-[10px] bg-emerald-50 p-4">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-900"
                strokeWidth={1.8}
              />

              <p className="text-xs font-normal leading-5 text-sky-900 font-['Inter']">
                Your request is used only to resolve this issue. We collect
                the minimum information needed — never passwords, MFA codes,
                full card numbers, or unrestricted location history.
              </p>
            </div>

            {/* Continue Button */}
            <button
              type="button"
              className="w-fit rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg font-['Inter']"
            >
              Continue to review
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}