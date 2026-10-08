import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ReportIpConcernSection() {
  return (
    <section className="w-full bg-white py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10">
        <div
          className="flex w-full flex-col items-center gap-2 rounded-lg px-8 py-12 text-center"
          style={{
            backgroundImage: "linear-gradient(135deg, #d32f2f 0%, #c62828 100%)",
          }}
        >
          <h2 className="font-['Inter'] text-2xl font-bold leading-[38.4px] text-white">
            ⚠️ Report
            <br />
            Intellectual
            <br />
            Property
            <br />
            Concern
          </h2>
          <p className="pb-2 font-['Inter'] text-base leading-[25.6px] text-white/90">
            Found trademark misuse, counterfeit content, or impersonation?
            Help us protect our brand.
          </p>
          <Link
            href="/contact"
            className="w-full rounded-md bg-white px-8 py-3 text-center font-['Inter'] text-base font-semibold text-[#d32f2f] transition-colors hover:bg-white/90"
          >
            Report Abuse →
          </Link>
          <span className="pt-2 text-[48px] leading-none">🚨</span>
        </div>
      </ScrollReveal>
    </section>
  );
}
