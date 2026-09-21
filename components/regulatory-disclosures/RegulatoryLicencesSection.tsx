import { FileCheck, Shield } from "lucide-react";

export function RegulatoryLicencesSection() {
  return (
    <section id="licences" className="w-full py-16 bg-stone-100 border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Licences &amp; authorizations
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Approved public authorization records
          </h2>
        </div>

        <div className="w-full max-w-[640px] px-6 py-8 bg-white rounded-2xl border border-stone-200 flex flex-col justify-start items-center text-center gap-2">
          <div className="size-10 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center text-gray-500 mb-1">
            <Shield className="size-5 text-gray-600" />
          </div>
          <h3 className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
            No public authorization records published yet
          </h3>
          <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5 max-w-[460px]">
            We only publish a licence or permit fact once it&apos;s approved for public display for the relevant market — nothing is inferred from general operation.
          </p>
        </div>
      </div>
    </section>
  );
}
