"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface CategoryOption {
  id: string;
  name: string;
  iconPath: string;
}

const categories: CategoryOption[] = [
  { id: "phone", name: "Phone", iconPath: "/images/lost-item/SVG (12).svg" },
  { id: "bag", name: "Bag", iconPath: "/images/lost-item/SVG (13).svg" },
  { id: "keys", name: "Keys", iconPath: "/images/lost-item/SVG (14).svg" },
  { id: "clothing", name: "Clothing", iconPath: "/images/lost-item/SVG (15).svg" },
  { id: "wallet", name: "Wallet / card", iconPath: "/images/lost-item/SVG (16).svg" },
  { id: "other", name: "Other", iconPath: "/images/lost-item/SVG (17).svg" },
];

export default function DescribeTheItemSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("phone");
  const [description, setDescription] = useState<string>("");
  const [isSensitive, setIsSensitive] = useState<boolean>(false);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const statusSection = document.getElementById("report-status");
    if (statusSection) {
      statusSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="step-2" className="w-full scroll-mt-20 bg-[#F5F4F1] py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Step 2
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Describe the item
          </h2>
          <p className="max-w-[500px] font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
            Just enough detail for our team to recognize it nothing more.
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleContinue}
          className="flex w-full max-w-[640px] flex-col gap-6 rounded-[20px] border border-stone-200 bg-white p-6 shadow-xs sm:p-9"
        >
          {/* Item Category Selection */}
          <div className="flex flex-col gap-2.5">
            <label className="font-['Inter'] text-sm font-semibold text-zinc-900">
              Item category
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex h-14 items-center justify-center gap-2.5 rounded-xl border px-3 transition-all cursor-pointer ${
                      isSelected
                        ? "border-blue-600 bg-indigo-50 text-blue-800 shadow-2xs"
                        : "border-stone-200 bg-white text-gray-600 hover:border-zinc-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="relative h-5 w-5 shrink-0">
                      <Image
                        src={cat.iconPath}
                        alt={cat.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-['Inter'] text-sm font-semibold">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Short Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="item-desc" className="font-['Inter'] text-sm font-semibold text-zinc-900">
              Short description
            </label>
            <textarea
              id="item-desc"
              rows={3}
              maxLength={280}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Color, type, and anything distinguishing — e.g. 'Black backpack, small tear on front pocket.'"
              className="w-full resize-none rounded-[10px] border border-stone-200 bg-white p-3.5 font-['Inter'] text-sm font-normal text-zinc-900 placeholder:text-neutral-500 shadow-2xs outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
            <div className="text-right font-['Inter'] text-xs font-normal text-gray-500">
              {description.length} / 280
            </div>
          </div>

          {/* Sensitive Material Toggle */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 p-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-['Inter'] text-sm font-semibold text-zinc-900">
                This item contains sensitive material
              </span>
              <span className="font-['Inter'] text-xs font-normal text-gray-500">
                ID, payment, medical, or access-related — don&apos;t describe the specifics
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isSensitive}
              onClick={() => setIsSensitive(!isSensitive)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                isSensitive ? "bg-blue-600" : "bg-stone-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${
                  isSensitive ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-md shadow-blue-600/25 transition-all duration-150 hover:bg-blue-500 active:scale-98 cursor-pointer"
          >
            Continue
          </button>
        </form>
      </ScrollReveal>
    </section>
  );
}
