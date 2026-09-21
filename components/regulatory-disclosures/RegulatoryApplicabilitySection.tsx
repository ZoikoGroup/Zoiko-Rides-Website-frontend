"use client";

import { useState } from "react";

export function RegulatoryApplicabilitySection() {
  const [market, setMarket] = useState("General (no market selected)");
  const [product, setProduct] = useState("All products");
  const [audience, setAudience] = useState("All audiences");
  const [appliedContext, setAppliedContext] = useState("general public context");

  const handleApply = () => {
    let contextStr = "";
    if (market !== "General (no market selected)") {
      contextStr += market;
    }
    if (product !== "All products") {
      contextStr += (contextStr ? ", " : "") + product;
    }
    if (audience !== "All audiences") {
      contextStr += (contextStr ? ", " : "") + audience;
    }
    setAppliedContext(contextStr || "general public context");
  };

  return (
    <section className="w-full py-16 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-2.5">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Applicability
          </span>
          <div className="flex flex-col gap-3">
            <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
              Select the context that applies to you
            </h2>
            <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6 max-w-3xl">
              We never infer your market or account context automatically — choose it explicitly, or browse the general index below.
            </p>
          </div>
        </div>

        {/* Filter Card */}
        <div className="w-full max-w-[820px] p-5 sm:p-6 bg-white rounded-2xl border border-stone-200 flex flex-col sm:flex-row flex-wrap items-end gap-3 sm:gap-4">
          <div className="flex-1 min-w-[200px] w-full flex flex-col gap-1.5">
            <label
              htmlFor="market-select"
              className="text-gray-600 text-xs font-semibold font-['Inter'] leading-5"
            >
              Market / jurisdiction
            </label>
            <select
              id="market-select"
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-100 rounded-[10px] border border-stone-200 text-zinc-900 text-sm font-normal font-['Inter'] focus:outline-hidden focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
            >
              <option value="General (no market selected)">General (no market selected)</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United States">United States</option>
              <option value="European Union">European Union</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>
          </div>

          <div className="flex-1 min-w-[180px] w-full flex flex-col gap-1.5">
            <label
              htmlFor="product-select"
              className="text-gray-600 text-xs font-semibold font-['Inter'] leading-5"
            >
              Product
            </label>
            <select
              id="product-select"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-100 rounded-[10px] border border-stone-200 text-zinc-900 text-sm font-normal font-['Inter'] focus:outline-hidden focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
            >
              <option value="All products">All products</option>
              <option value="Standard Rides">Standard Rides</option>
              <option value="Executive Rides">Executive Rides</option>
              <option value="Airport Transfers">Airport Transfers</option>
              <option value="Fleet & Business">Fleet &amp; Business</option>
            </select>
          </div>

          <div className="flex-1 min-w-[180px] w-full flex flex-col gap-1.5">
            <label
              htmlFor="audience-select"
              className="text-gray-600 text-xs font-semibold font-['Inter'] leading-5"
            >
              Audience
            </label>
            <select
              id="audience-select"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-100 rounded-[10px] border border-stone-200 text-zinc-900 text-sm font-normal font-['Inter'] focus:outline-hidden focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
            >
              <option value="All audiences">All audiences</option>
              <option value="Riders">Riders</option>
              <option value="Drivers">Drivers</option>
              <option value="Corporate / Fleet Partners">Corporate / Fleet Partners</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="px-5 py-3 bg-white hover:bg-stone-50 text-zinc-900 text-xs font-bold font-['Inter'] rounded-full border border-stone-200 transition-colors shrink-0 cursor-pointer h-[46px]"
          >
            Apply
          </button>
        </div>

        <div className="max-w-[640px]">
          <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5">
            Showing: {appliedContext}. Disclosures below are those approved for this context — an unselected market is never treated as &quot;not applicable.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
