"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function LockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.582 10.0834H6.41536C5.40284 10.0834 4.58203 10.9042 4.58203 11.9167V16.5C4.58203 17.5126 5.40284 18.3334 6.41536 18.3334H15.582C16.5946 18.3334 17.4154 17.5126 17.4154 16.5V11.9167C17.4154 10.9042 16.5946 10.0834 15.582 10.0834Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path d="M7.33203 10.0833V7.33329C7.33203 6.36083 7.71834 5.4282 8.40597 4.74057C9.09361 4.05293 10.0262 3.66663 10.9987 3.66663C11.9712 3.66663 12.9038 4.05293 13.5914 4.74057C14.2791 5.4282 14.6654 6.36083 14.6654 7.33329V10.0833" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

export default function PrivacySection() {
  return (
    <section id="privacy" className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-14 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-[140px]">
        <div className="order-2 flex flex-1 flex-col items-start gap-[10px] lg:order-1">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Privacy
          </span>
          <h2 className="font-['Space_Grotesk'] text-[26px] font-bold leading-[40.3px] tracking-[-0.26px] text-[#12131c] lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.34px]">
            Sensitive data stays purpose- and role-restricted
          </h2>
          <p className="pt-1 font-['Inter'] text-[16px] leading-[24.8px] text-[#5a5c6b] lg:text-base lg:leading-relaxed">
            Precise location, safety incidents, accessibility needs and
            identity-verification data are restricted by purpose and role —
            not broadly visible because a report was filed.
          </p>

          <div className="flex w-full items-start gap-3.5 pt-3">
            <div className="shrink-0 pt-0.5">
              <LockIcon />
            </div>
            <div className="flex flex-col gap-0.5">
              <h3 className="font-['Space_Grotesk'] text-[15px] font-bold leading-[23.25px] text-[#12131c]">
                No case data in analytics
              </h3>
              <p className="font-['Inter'] text-sm leading-[21.7px] text-[#5a5c6b]">
                Case, subject, trip, location and free-text report data never
                enter marketing analytics.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 relative h-[420px] w-full shrink-0 overflow-hidden rounded-[20px] lg:order-2 lg:w-auto lg:flex-1">
          <img
            src="/images/community-guidelines/support-specialist-headset-assisting-customer.jpg"
            alt="A support specialist wearing a headset, assisting a customer"
            className="absolute left-[-207.21%] top-0 h-full w-[514.41%] max-w-none object-cover lg:left-[-7.07%] lg:w-[114.13%]"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
