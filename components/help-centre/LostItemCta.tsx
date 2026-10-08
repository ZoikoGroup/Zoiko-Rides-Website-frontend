import Link from "next/link";

export function LostItemCta() {
  return (
    <section
      id="lost-item-cta"
      className="w-full px-6 sm:px-12 lg:px-16 xl:px-36 py-16 bg-stone-100 scroll-mt-20"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-start items-start">
        <div className="w-full px-10 py-9 bg-indigo-50 rounded-[20px] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 flex-wrap">
          <div className="min-w-0 lg:min-w-[480px] flex flex-col justify-start items-start gap-2">
            <div className="self-stretch flex flex-col justify-start items-start">
              <h3 className="justify-center text-zinc-900 text-2xl font-bold font-['Space_Grotesk']">
                Left something behind?
              </h3>
            </div>
            <div className="w-full max-w-[480px] flex flex-col justify-start items-start">
              <p className="justify-center text-zinc-700 text-sm font-normal font-['Inter']">
                Start with your recent ride and follow the lost-item recovery flow.
              </p>
            </div>
            <div className="w-full max-w-[480px] flex flex-col justify-start items-start">
              <p className="justify-center text-zinc-700 text-sm font-normal font-['Inter']">
                We can&apos;t guarantee recovery, and we never share a driver&apos;s contact<br className="hidden sm:inline" /> details or location directly.
              </p>
            </div>
          </div>
          <Link
            href="/lost-item"
            className="px-7 py-3.5 bg-blue-600 hover:bg-blue-700 transition-colors rounded-[999px] flex justify-start items-center shrink-0"
          >
            <span className="justify-center text-white text-base font-semibold font-['Inter']">
              Find a lost item
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default LostItemCta;