"use client";

import { useState } from "react";
import { User, Lock } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StepIdentitySection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      const orgSection = document.getElementById("step-organization");
      orgSection?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-3">
              <div className="text-xs font-semibold tracking-tight text-slate-500 font-heading uppercase">
                STEP 2 · IDENTITY
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-heading leading-tight">
                Let&apos;s confirm it&apos;s you
              </h2>
              <p className="text-base font-normal text-zinc-600 font-sans leading-relaxed max-w-md">
                We link this setup to your existing Zoiko identity where possible — never creating a
                second, duplicate person record.
              </p>
            </div>

            {/* Right Column: Interactive Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] bg-white rounded-[20px] p-8 shadow-sm border border-slate-200/80 flex flex-col items-center text-center gap-5">
                {/* User Icon Box */}
                <div className="w-12 h-12 bg-[#EFF6FF] rounded-2xl flex items-center justify-center text-[#245DFF] shrink-0 shadow-xs">
                  <User className="w-6 h-6 stroke-[2]" />
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-[#0B1528] font-heading leading-6">
                    Sign in to continue
                  </h3>
                  <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                    Use your existing Zoiko account, or continue with a work email if you&apos;re
                    new.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    required
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[10px] text-sm text-[#0B1528] font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#245DFF] transition-all"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 shadow-sm"
                  >
                    Continue
                  </button>
                </form>

                {/* Footer Security Note */}
                <div className="flex items-center gap-2 text-xs text-slate-400 font-sans">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Your session stays secure — we never show this identity step to anyone else.</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
