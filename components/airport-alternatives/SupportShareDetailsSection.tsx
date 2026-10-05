"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Paperclip, Send, Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const WHAT_WE_SHARE = [
  "Airport, date and pickup time",
  "Your group, luggage and must-haves",
  "The options you’ve already seen",
];

const CONTACT_CHANNELS = ["In-app message", "Email", "Call me back"];

export function SupportShareDetailsSection() {
  const [selectedChannel, setSelectedChannel] = useState("In-app message");
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
    }, 900);
  };

  return (
    <section id="support-share" className="w-full bg-[#F5F4F1] py-16 sm:py-20 lg:py-24 border-b border-neutral-100 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Image with Attached Pill */}
          <ScrollReveal className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[480px] h-[380px] sm:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-neutral-200">
              <Image
                src="/images/airport-alternatives/Rider messaging support on a phone.png"
                alt="Rider messaging support"
                fill
                className="object-cover object-center"
              />

              {/* Floating Attachment Badge */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-neutral-100 flex items-center gap-2">
                <Paperclip className="w-4 h-4 text-[#2457FF]" />
                <span className="text-xs sm:text-sm font-semibold font-sans text-neutral-900">
                  Trip details attached
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Support Sharing Card */}
          <ScrollReveal delay={0.15} className="lg:col-span-7">
            <div className="w-full bg-white rounded-3xl p-7 sm:p-10 border border-neutral-200/90 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
                  Get help without repeating <br className="hidden sm:inline" />
                  yourself
                </h2>
                <p className="text-sm sm:text-base font-normal font-sans text-neutral-600 leading-relaxed">
                  We send Support only what they need to help with this trip.
                </p>
              </div>

              {/* What we'll share */}
              <div className="flex flex-col gap-3 pt-2">
                <span className="text-sm font-semibold font-heading text-neutral-900">
                  What we’ll share
                </span>
                <div className="flex flex-col gap-2.5">
                  {WHAT_WE_SHARE.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm font-sans text-neutral-700">
                      <div className="w-5 h-5 rounded-full bg-blue-50 text-[#2457FF] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* How should we reach you? */}
              <div className="flex flex-col gap-2.5 pt-2">
                <span className="text-sm font-semibold font-heading text-neutral-900">
                  How should we reach you?
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {CONTACT_CHANNELS.map((ch) => {
                    const isSelected = selectedChannel === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setSelectedChannel(ch)}
                        className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium font-sans transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#2457FF] text-white shadow-xs"
                            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-neutral-400 font-sans">
                  Contact options depend on your area.
                </span>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSending || isSent}
                  className="h-12 px-7 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 disabled:bg-emerald-600 text-white rounded-full text-sm sm:text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-blue-600/20 cursor-pointer"
                >
                  {isSending ? (
                    "Sending to Support..."
                  ) : isSent ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      Request Sent
                    </>
                  ) : (
                    <>
                      Send to Rider Support
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <span className="text-xs font-normal font-sans text-neutral-400">
                  {isSent ? "We’ve notified our team." : "We’ll confirm once it’s received."}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
