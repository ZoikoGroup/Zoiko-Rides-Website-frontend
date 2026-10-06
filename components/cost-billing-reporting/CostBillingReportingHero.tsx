"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ReceiptText, FileSpreadsheet, Lock } from "lucide-react";

interface CostBillingReportingHeroProps {
  onFindClick?: () => void;
}

export default function CostBillingReportingHero({
  onFindClick,
}: CostBillingReportingHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleScrollToSection = () => {
    if (onFindClick) {
      onFindClick();
    } else {
      const el = document.getElementById("understand-resolve");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-[#0B1528] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      {/* Background Graphic Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/cost-billing-reporting/Section - 01 HERO (1).png"
          alt="Financial data background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[53px] lg:leading-[58px]">
              Costs, billing &amp;
              <br />
              reporting
            </h1>

            <p className="mt-4 max-w-[500px] font-['Inter'] text-base font-normal leading-7 text-[#BFDBFE] sm:text-lg">
              Understand cost controls, statements and operational reporting.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleScrollToSection}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 font-['Inter'] text-base font-semibold leading-4 text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-md active:scale-95"
              >
                Find what you need
              </button>

              <Link
                href="/create-business-account"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3.5 font-['Inter'] text-base font-semibold leading-4 text-[#0B1528] shadow-sm transition-all duration-200 hover:border-white hover:bg-gray-100 active:scale-95"
              >
                Open billing
              </Link>
            </div>

            {/* Micro disclaimer note */}
            <div className="mt-8 flex max-w-[520px] items-start gap-3 border-t border-gray-700/60 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-400">
                <Lock className="h-5 w-5" strokeWidth={2} />
              </div>
              <p className="font-['Inter'] text-sm font-normal leading-5 text-[#94A3B8]">
                Financial resources explain concepts and artifacts. Authoritative
                balances, postings, invoices/statements and
                organization-specific data appear only in the appropriate
                signed-in finance workflow.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Graphic Card */}
          <div className="relative w-full">
            <div className="relative h-[340px] w-full overflow-hidden rounded-[20px] sm:p-6">
              <Image
                src="/images/cost-billing-reporting/Background (5).png"
                alt="Costs, billing & reporting illustration"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 579px"
                className="object-cover rounded-[34px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
