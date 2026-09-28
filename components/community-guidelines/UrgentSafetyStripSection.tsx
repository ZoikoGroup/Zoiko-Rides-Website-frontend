"use client";

import Link from "next/link";

export default function UrgentSafetyStripSection() {
  return (
    <section className="w-full border-b border-[#2c2e3d] bg-[#12131c] py-3 lg:hidden">
      <div className="mx-auto flex w-full flex-col gap-4 px-6">
        <p className="font-['Inter'] text-[13.5px] leading-[20.93px] text-white">
          <span className="font-bold">In immediate danger?</span>{" "}
          <span className="text-[#c7c9d8]">Use Safety, not this page.</span>{" "}
          <span className="font-bold">Everything else</span>{" "}
          <span className="text-[#c7c9d8]">goes through Report an issue.</span>
        </p>

        <div className="flex items-center gap-2.5">
          <Link
            href="/safety-overview"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#ff5e1a] bg-white px-[18px] py-2.5 font-['Inter'] text-[13px] font-bold text-[#12131c]"
          >
            <span className="size-2 shrink-0 rounded-full bg-[#ff5e1a]" />
            Urgent Safety
          </Link>
          <Link
            href="/report-an-issue"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-[18px] py-2.5 font-['Inter'] text-[13px] font-semibold text-white"
          >
            Report an issue
          </Link>
        </div>
      </div>
    </section>
  );
}
