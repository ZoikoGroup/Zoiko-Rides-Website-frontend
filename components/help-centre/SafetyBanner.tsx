import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SafetyBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-[#2A1400] to-[#12131C] px-6 sm:px-12 lg:px-16 xl:px-36">
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-8">
        <div className="flex min-w-[280px] items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFB10026]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#FFB100]"
            >
              <path
                d="M12 3 4 6v6c0 4.4 3.4 7.6 8 9 4.6-1.4 8-4.6 8-9V6l-8-3Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 11v3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="max-w-[520px]">
            <h2 className="text-xl font-bold text-white font-['Space_Grotesk']">
              Need urgent safety help?
            </h2>
            <p className="text-sm font-normal leading-6 text-[#D9BE8C] font-['Inter']">
              This routes straight to Safety / SOS — independent of Help, and
              reachable even if search or support is degraded.
            </p>
          </div>
        </div>

        <Link
          href="/report-an-issue"
          className="flex shrink-0 items-center gap-2 rounded-[999px] bg-[#FFB100] px-7 py-3.5 text-base font-bold text-black font-['Inter'] transition-colors hover:bg-orange-600"
        >
          <span>Urgent safety help</span>
        </Link>
      </div>
    </section>
  );
}
