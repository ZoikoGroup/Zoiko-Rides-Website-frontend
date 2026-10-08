"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function PermissionRequestSection() {
  return (
    <section id="permission-request" className="w-full bg-[#fbfcff] py-16 lg:py-[70px] scroll-mt-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile (lg:hidden) */}
        <div
          className="flex w-full flex-col items-center gap-2 rounded-lg px-8 py-12 text-center lg:hidden"
          style={{ backgroundImage: "linear-gradient(135deg, #0e1e4c 0%, #1a2a5f 100%)" }}
        >
          <h2 className="font-['Inter'] text-2xl font-bold leading-[38.4px] text-white">
            📝 Request
            <br />
            Permission
          </h2>
          <p className="pb-2 font-['Inter'] text-base leading-[25.6px] text-white/90">
            Need to use Zoiko Rides brand assets commercially? Request
            explicit permission from our team.
          </p>
          <Link
            href="/contact"
            className="w-full rounded-md bg-[#5b5ff5] px-8 py-3 text-center font-['Inter'] text-base font-semibold text-white transition-colors hover:bg-[#484ce0]"
          >
            Request Permission →
          </Link>
          <span className="pt-2 text-[48px] leading-none">📋</span>
        </div>

        {/* Desktop (hidden below lg) */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden w-full max-w-[768px] flex-col items-center gap-12 lg:flex"
        >
          <h2 className="text-center font-['Space_Grotesk'] text-[28px] font-bold leading-[34px] text-[#111827] lg:text-[40px] lg:leading-[40px]">
            Request Brand Usage Permission
          </h2>

          <div className="flex w-full flex-col gap-6 rounded-2xl border border-[#e5e7eb] bg-white p-8">
            <div className="flex w-full flex-col gap-2">
              <label htmlFor="ip-full-name" className="font-['Inter'] text-[15px] text-[#111827]">
                Full Name
              </label>
              <input
                id="ip-full-name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-[#d1d5db] px-4 py-[11px] font-['Inter'] text-base text-[#111827] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div className="flex w-full flex-col gap-2">
              <label htmlFor="ip-company" className="font-['Inter'] text-[15px] text-[#111827]">
                Company/Organization
              </label>
              <input
                id="ip-company"
                type="text"
                placeholder="Company name"
                className="w-full rounded-lg border border-[#d1d5db] px-4 py-[11px] font-['Inter'] text-base text-[#111827] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div className="flex w-full flex-col gap-2">
              <label htmlFor="ip-email" className="font-['Inter'] text-[15px] text-[#111827]">
                Email Address
              </label>
              <input
                id="ip-email"
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-[#d1d5db] px-4 py-[11px] font-['Inter'] text-base text-[#111827] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div className="flex w-full flex-col gap-2">
              <label htmlFor="ip-request-type" className="font-['Inter'] text-[15px] text-[#111827]">
                Request Type
              </label>
              <select
                id="ip-request-type"
                defaultValue=""
                className="w-full rounded-lg border border-[#d1d5db] bg-[#efefef] px-5 py-2 font-['Inter'] text-base text-[#111827] focus:border-[#2563eb] focus:outline-none"
              >
                <option value="" disabled>
                  Select request type...
                </option>
                <option value="logo-usage">Logo usage</option>
                <option value="press-media">Press &amp; media</option>
                <option value="partnership">Partnership / co-branding</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex w-full flex-col gap-2">
              <label htmlFor="ip-request-details" className="font-['Inter'] text-[15px] text-[#111827]">
                Describe Your Request
              </label>
              <textarea
                id="ip-request-details"
                rows={5}
                placeholder="Please provide details about how you want to use Zoiko Rides branding..."
                className="w-full resize-none rounded-lg border border-[#d1d5db] px-4 py-2 font-['Inter'] text-base text-[#111827] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#2563eb] px-6 py-3 font-['Inter'] text-base text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Submit Request
            </button>
          </div>
        </form>
      </ScrollReveal>
    </section>
  );
}
