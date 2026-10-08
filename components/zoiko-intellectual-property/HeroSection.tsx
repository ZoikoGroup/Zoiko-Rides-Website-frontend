import Link from "next/link";
import Image from "next/image";

const legalLinks = [
  { label: "Terms", href: "/terms-of-service", current: false },
  { label: "Privacy", href: "/privacy-policy", current: false },
  { label: "Cookies", href: "/cookie-policy", current: false },
  { label: "Cookie settings", href: "/cookie-settings", current: false },
  { label: "Accessibility statement", href: "/accessibility-statement", current: false },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures", current: false },
  { label: "Intellectual property", href: "/zoiko-intellectual-property", current: true },
];

export default function HeroSection() {
  return (
    <section className="w-full">
      {/* Mobile (lg:hidden) */}
      <div
        className="flex w-full flex-col items-center gap-4 px-8 py-24 text-center lg:hidden"
        style={{ background: "linear-gradient(135deg, #0e1e4c 0%, #1a2a5f 100%)" }}
      >
        <h1 className="font-['Inter'] text-[40px] font-extrabold leading-[44px] text-white">
          Intellectual
          <br />
          Property &amp;
          <br />
          Brand
          <br />
          Guidelines
        </h1>
        <p className="font-['Inter'] text-[17.6px] leading-[28.16px] text-white/95">
          Comprehensive guidelines for using Zoiko Rides brand assets, legal
          notices, and intellectual property information.
        </p>
        <div className="flex w-full flex-col gap-4 pt-4">
          <Link
            href="#brand-notices"
            className="w-full rounded-md bg-[#5b5ff5] px-8 py-3 text-center font-['Inter'] text-base font-bold text-white transition-colors hover:bg-[#484ce0]"
          >
            📋 Brand &amp; Content Notices
          </Link>
          <Link
            href="#third-party-notices"
            className="w-full rounded-md border-2 border-white px-8 py-3 text-center font-['Inter'] text-base font-bold text-white transition-colors hover:bg-white/10"
          >
            🔗 Third-Party Notices
          </Link>
          <Link
            href="#permission-request"
            className="w-full rounded-md bg-[#5b5ff5] px-8 py-3 text-center font-['Inter'] text-base font-bold text-white transition-colors hover:bg-[#484ce0]"
          >
            ✉️ Request Permission
          </Link>
        </div>
      </div>

      {/* Desktop (unchanged, hidden below lg) */}
      <div className="hidden w-full border-b border-[#e4e2dc] bg-white py-16 lg:block lg:py-[70px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:gap-12 lg:px-[140px]">
          <aside className="flex w-full shrink-0 flex-col items-start rounded-[18px] bg-[#0c1424] px-[22px] pb-[26px] pt-[25px] lg:sticky lg:top-6 lg:w-[250px]">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.72px] text-white">
              Legal &amp; Privacy
            </span>
            <nav className="flex w-full flex-col pt-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`w-full py-[7.5px] font-['Inter'] text-[14.5px] transition-colors ${
                    link.current
                      ? "font-semibold text-white"
                      : link.label === "Privacy"
                        ? "font-semibold text-[#9d97c4] hover:text-white"
                        : "font-normal text-[#9d97c4] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>

          <div className="flex w-full flex-1 flex-col items-start gap-3 pt-1">
            <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
              Privacy
            </span>
            <h1 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[38px] text-[#111827] lg:text-[50px] lg:leading-[61.6px]">
              Intellectual Property &amp; Brand Guidelines
            </h1>
            <p className="max-w-[600px] font-['Inter'] text-base leading-[25.6px] text-[#5a5c6b]">
              Comprehensive guidelines for using Zoiko Rides brand assets,
              legal notices, and intellectual property information.
            </p>

            <div className="flex w-full flex-wrap items-stretch gap-3 pt-3">
              <Link
                href="#third-party-notices"
                className="inline-flex items-center rounded-full bg-[#2457ff] px-6 py-[13px] font-['Inter'] text-base font-bold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                Third-Party Notices
              </Link>
              <Link
                href="#permission-request"
                className="inline-flex items-center rounded-full border border-[#e4e2dc] bg-white px-6 py-[13px] font-['Inter'] text-[14.5px] font-semibold text-[#12131c] transition-colors hover:bg-[#f5f4f1]"
              >
                Request Permission
              </Link>
            </div>

            <div className="flex w-full max-w-[680px] flex-col gap-5 rounded-2xl border border-[#e4e2dc] px-6 py-[22px] sm:flex-row sm:items-start sm:justify-center">
              <div className="flex flex-1 flex-col gap-1">
                <span className="font-['Inter'] text-[11.5px] font-semibold uppercase tracking-[0.46px] text-[#7b7d8a]">
                  Notice version
                </span>
                <span className="font-['Inter'] text-[14.5px] font-semibold text-[#12131c]">
                  Decmber 14, 2024
                </span>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-center">
                <span className="font-['Inter'] text-[13.6px] font-semibold uppercase text-[#666]">
                  Version
                </span>
                <span className="font-['Inter'] text-[14.5px] font-semibold text-[#12131c]">
                  2.1.0
                </span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="font-['Inter'] text-[11.5px] font-semibold uppercase tracking-[0.46px] text-[#7b7d8a]">
                  Status
                </span>
                <span className="inline-flex w-fit items-center justify-center rounded bg-[#d4edda] px-3 py-[5px] font-['Inter'] text-[12.8px] font-semibold text-[#155724]">
                  ✓ Effective
                </span>
              </div>
            </div>

            <div className="flex max-w-[600px] items-start gap-2.5 pt-2">
              <Image
                src="/images/zoiko-intellectual-property/info-icon.svg"
                alt=""
                width={15}
                height={15}
                unoptimized
                className="mt-0.5 shrink-0"
              />
              <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#7b7d8a]">
                This page supports understanding. The current, source-approved
                Privacy notice remains the operative version.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
