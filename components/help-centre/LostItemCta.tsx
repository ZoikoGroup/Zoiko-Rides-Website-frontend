import Link from "next/link";

export function LostItemCta() {
  return (
    <section className="w-full bg-stone-100 px-6 py-16 sm:px-12 lg:px-36">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-indigo-50 px-6 py-9 sm:px-10">
        <div className="max-w-[480px] min-w-[280px]">
          <h2 className="text-2xl font-bold text-zinc-900 font-['Space_Grotesk']">
            Left something behind?
          </h2>
          <p className="mt-2 text-sm text-zinc-700 font-['Inter']">
            Start with your recent ride and follow the lost-item recovery flow.
          </p>
          <p className="text-sm text-zinc-700 font-['Inter']">
            We can&apos;t guarantee recovery, and we never share a driver&apos;s contact
            <br className="hidden sm:inline" /> details or location directly.
          </p>
        </div>
        <Link
          href="/lost-item"
          className="shrink-0 rounded-[999px] bg-blue-600 px-7 py-3.5 text-base font-semibold text-white font-['Inter'] transition-colors hover:bg-blue-700"
        >
          Find a lost item
        </Link>
      </div>
    </section>
  );
}
