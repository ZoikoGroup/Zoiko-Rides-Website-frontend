import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SafetyBanner() {
  return (
    <section className="w-full bg-zinc-900 px-6 sm:px-12 lg:px-16 xl:px-36">
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-8">
        <div className="flex min-w-[280px] items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/20">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-orange-500"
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
             <p className="text-sm font-normal leading-6 text-stone-300 font-['Inter']">
              Safety issues should go directly to the approved safety flow, not through
              <br className="hidden sm:inline" /> general Help.
            </p>
          </div>
        </div>

        <Link
          href="/report-an-issue"
          className="flex shrink-0 items-center gap-2 rounded-[999px] bg-orange-500 px-7 py-3.5 text-base font-bold text-white font-['Inter'] transition-colors hover:bg-orange-600"
        >
           <span>Get safety help</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
