import { Cpu, SquareMinus } from "lucide-react";

export function RegulatoryWorkerAlgorithmicSection() {
  return (
    <section id="worker" className="w-full py-16 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Worker &amp; algorithmic disclosures
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-8">
            Monitoring, automated decisions &amp; appeal
          </h2>
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6 max-w-3xl">
            Where approved statements exist, they&apos;ll describe monitoring, automated decision-making, human review, and appeal rights — without inferring anyone&apos;s worker classification.
          </p>
        </div>

        <div className="w-full max-w-[640px] px-6 py-8 bg-neutral-50 rounded-2xl border border-stone-200 flex flex-col justify-start items-center text-center gap-2">
          <div className="size-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-gray-500 mb-1">
            <SquareMinus className="size-5 text-gray-600" />
          </div>
          <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
            No approved worker/algorithmic statements published yet
          </h3>
          <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5 max-w-[460px]">
            This page never infers or states a worker&apos;s classification — that&apos;s a separate, governed determination.
          </p>
        </div>
      </div>
    </section>
  );
}
