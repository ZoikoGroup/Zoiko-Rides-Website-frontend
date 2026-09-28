import React from "react";
import { Check, X } from "lucide-react";

export default function SupportScopeSection() {
  const canList = [
    "Operational questions and guidance",
    "Technical integration support",
    "Routing you to authorized specialists",
    "Compliance and requirement guidance",
    "Account access and administration",
  ];

  const cannotList = [
    "Change earnings or create payouts",
    "Restore account access or override restrictions",
    "Modify trip or booking records",
    "Make eligibility or approval decisions",
    "Handle safety incidents (separate path)",
  ];

  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-['Space_Grotesk'] font-extrabold text-neutral-900 tracking-tight">
            What support can and cannot do
          </h1>
          <p className="text-sm font-['Space_Grotesk'] md:text-base text-neutral-600">
            Support helps you navigate operational, technical, and
            administrative issues. Here&apos;s what you should know.
          </p>
        </div>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Box: Can help with */}
          <div className="bg-[#F0FDF4] border-l-4 border-[#16A34A] rounded-xl p-8 space-y-6 shadow-2xs">
            <div className="flex items-center gap-2 text-[#16A34A] font-bold text-lg">
              <Check className="w-5 h-5" />
              <span>Support can help with</span>
            </div>
            <ul className="space-y-4 text-[#111827] text-sm md:text-base">
              {canList.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#111827] font-bold">
                    &rarr;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Box: Cannot directly */}
          <div className="bg-[#FEF2F2] border-l-4 border-l-[#DC2626] rounded-xl p-8 space-y-6 shadow-2xs">
            <div className="flex items-center gap-2 text-[#DC2626] font-bold text-lg">
              <X className="w-5 h-5" />
              <span>Support cannot directly</span>
            </div>
            <ul className="space-y-4 text-[#111827] text-sm md:text-base">
              {cannotList.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#111827] font-bold">
                    &minus;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Callout Box */}
        <div className="bg-[#EFF6FF] rounded-xl border-l-4 border-[#2563FF] p-6 text-[#111827] text-sm md:text-base leading-relaxed">
          <p>
            <strong className="text-neutral-900 font-semibold">
              For issues requiring authorized decisions
            </strong>{" "}
            (settlements, appeals, restrictions, safety), support routes you to
            the appropriate governed workflow where decisions are made by
            authorized teams.
          </p>
        </div>
      </div>
    </div>
  );
}
