"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/shared/SocialIcons";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

const COLUMNS: FooterColumn[] = [
  {
    title: "RIDE",
    links: [
      { label: "Get a ride", href: "/get-a-ride" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Download app", href: "/download-app" },
      { label: "Fare & quote guide", href: "/rides-fare-quote-guide" },
      { label: "Rider support", href: "/rider-support" },
    ],
  },
  {
    title: "RIDE OPTIONS",
    links: [
      { label: "Live market products", href: "/live-market-products" },
      { label: "Compare ride options", href: "/compare-ride-options" },
    ],
  },
  {
    title: "SCHEDULE & AIRPORTS",
    links: [
      { label: "Schedule a ride", href: "/schedule-ride" },
      { label: "Airport rides", href: "/airport-rides" },
      { label: "Pickup guide", href: "/pickup-guide" },
      { label: "Airports served", href: "/airports-served" },
    ],
  },
  {
    title: "DRIVE",
    links: [
      { label: "Start driving", href: "/start-driving" },
      { label: "How driving works", href: "/drive-how-driving-works" },
      { label: "Application", href: "/drive-application" },
      { label: "Requirements", href: "/driver-requirements" },
    ],
  },
  {
    title: "DRIVER RESOURCES",
    links: [
      { label: "Driver app", href: "/driver-resource-drive-app" },
      { label: "Safety", href: "/zoiko-driver-safety" },
      { label: "Earnings & payments", href: "/earnings-and-payments" },
      { label: "Account", href: "/driver-resources-account" },
      { label: "Support", href: "/driver-resource-support" },
    ],
  },
  {
    title: "FLEETS & PARTNERS",
    links: [
      { label: "Fleet operators", href: "/fleet-operators" },
      { label: "Transport partners", href: "/transport-partners" },
      { label: "Requirements", href: "/fleet-and-partner-requirements" },
      { label: "Enquiries", href: "/fleet-enquiries" },
      { label: "Support", href: "/fleet-and-partner-support" },
    ],
  },
  {
    title: "BUSINESS",
    links: [
      { label: "Business overview", href: "/business-overview" },
      { label: "Employee travel", href: "/business-employee-travel" },
      { label: "Guest travel", href: "/business-guest-travel" },
      { label: "Airport travel", href: "/business-airport-travel" },
      { label: "Support", href: "/business-support" },
      { label: "Talk to sales", href: "/business-talk-to-sales" },
    ],
  },
  {
    title: "SAFETY & ACCESSIBILITY",
    links: [
      { label: "Safety overview", href: "/safety-overview" },
      { label: "Rider safety", href: "/rider-safety" },
      { label: "Driver safety", href: "/driver-safety" },
      { label: "Accessibility", href: "/accessibility" },  
      { label: "Community guidelines", href: "/community-guidelines" },
      { label: "Report an issue", href: "/report-an-issue" },
    ],
  },
  {
    title: "WHERE WE RIDE",
    links: [
      { label: "Launch market", href: "/where-we-ride-launch-market" },
      { label: "Coverage area", href: "/where-we-ride-coverage-area" },
      { label: "Airports", href: "/where-we-ride/airports" },
      { label: "Ride locally", href: "/ride-locally" },
      { label: "Drive locally", href: "/where-we-ride-drive-locally" },
      { label: "Join waitlist", href: "/where-we-ride/join-waitlist" },
    ],
  },
  {
    title: "HELP & SUPPORT",
    links: [
      { label: "Help center", href: "/help-center" },
      { label: "Rider support", href: "/rider-support" },
      { label: "Driver support", href: "/driver-support" },
      { label: "Lost item", href: "/lost-item" },
      { label: "Payments", href: "/payments" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Group website", href: "https://zoikotech.com/" },
    ],
  },
 {
    title: "LEGAL & PRIVACY",
    links: [
      { label: "Terms", href: "/terms-of-service" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Cookies", href: "/cookie-policy"},
      { label: "Cookie settings", href: "/cookie-settings" },
      { label: "Accessibility statement", href: "/accessibility-statement" },
      { label: "Regulatory disclosures", href: "/regulatory-disclosures" },
      { label: "Intellectual property", href: "/zoiko-intellectual-property" },
    ],
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
  { label: "TikTok", href: "https://tiktok.com", Icon: TikTokIcon },
];

const BOTTOM_LINKS = [
  { label: "Terms", href: "/terms-of-service" },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Cookies", href: "/cookie-policy" },
  { label: "Cookie settings", href: "/cookie-settings" },
  { label: "Accessibility statement", href: "/accessibility-statement" },
  { label: "Regulatory disclosures", href: "/regulatory-disclosures" },
  { label: "Community Guidelines", href: "/community-guidelines" },
  { label: "Intellectual Property", href: "/zoiko-intellectual-property" },
];

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.7 12.4c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.7-.7-1.4 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.4-.9-2.4-3zM14.4 6.3c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5.9.1 1.9-.5 2.5-1.2Z" />
    </svg>
  );
}

function PlayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.8 3.4c-.3.3-.5.8-.5 1.4v14.4c0 .6.2 1.1.5 1.4l.1.1L13 12.2v-.2L4.9 3.3l-.1.1Z" />
      <path d="m15.8 15 2.7-1.5c.8-.4.8-1.5 0-1.9L15.8 10l-2.9 2.1 2.9 2.9Z" />
      <path d="M13.9 12.1 5.6 20.3c.3.3.9.4 1.5 0l9.3-5.3-2.5-2.9Z" />
      <path d="M13.9 11.9 6.4 3.7c-.4-.3-1-.3-1.5 0l8.4 8.2 2.9-2.1" />
    </svg>
  );
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 pt-14 pb-7">
        <div className="mx-auto max-w-[1240px] flex flex-col justify-start items-start">
          {/* Logo & Description */}
          <Link href="/" className="px-3.5 py-2 bg-white rounded-lg inline-flex justify-start items-center">
            <Image
              src="/logo.png"
              alt="Zoiko Rides"
              width={798}
              height={136}
              className="h-6 w-auto"
            />
          </Link>
          <div className="w-full max-w-[480px] pt-4 flex flex-col justify-start items-start">
            <p className="text-zinc-400 text-xs font-normal font-sans leading-5">
              Your ride, right when you need it. The footer below is the full extension of the
              top navigation — every rider, driver, business, safety and support journey
              continues here, alongside company and legal information.
            </p>
          </div>

          {/* 12 Columns Navigation Grid */}
          <div className="w-full pt-6 pb-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
            {COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col justify-start items-start">
                <div className="pb-3.5 flex justify-start items-end">
                  <h4 className="text-white text-xs font-bold font-sans uppercase tracking-wide">
                    {column.title}
                  </h4>
                </div>
                <div className="flex flex-col justify-start items-start gap-2">
                  {column.links.map((link) => (
                    <div key={link.label} className="pt-[2.5px] flex flex-col justify-start items-start">
                      <Link
                        href={link.href}
                        className="text-neutral-300 text-xs font-normal font-sans leading-4 hover:text-white transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Get App & Follow Zoiko Rides */}
          <div className="w-full py-7 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-start gap-7">
            {/* Get App */}
            <div className="flex-1 pt-6 flex flex-col justify-start items-start gap-3.5">
              <div className="text-zinc-400 text-xs font-bold font-sans uppercase tracking-wide">
                GET THE APP
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/download-app"
                  className="px-3.5 py-2.5 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex items-center gap-2 hover:bg-slate-800 transition-colors"
                >
                  <AppleIcon className="size-5 text-white shrink-0" />
                  <div className="text-left">
                    <div className="text-zinc-400 text-[9.5px] font-normal font-sans leading-3">Download on the</div>
                    <div className="text-white text-xs font-bold font-sans leading-4">App Store</div>
                  </div>
                </Link>
                <Link
                  href="/download-app"
                  className="px-3.5 py-2.5 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex items-center gap-2 hover:bg-slate-800 transition-colors"
                >
                  <img src="/images/SVG.png" className="size-5 text-white shrink-0" />
                  <div className="text-left">
                    <div className="text-zinc-400 text-[9.5px] font-normal font-sans leading-3">Get it on</div>
                    <div className="text-white text-xs font-bold font-sans leading-4">Google Play</div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Follow Zoiko Rides */}
            <div className="flex-1 pt-6 pb-4 flex flex-col justify-start items-start gap-3.5">
              <div className="text-zinc-400 text-xs font-bold font-sans uppercase tracking-wide">
                FOLLOW ZOIKO RIDES
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center text-neutral-300 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Global & European Headquarters */}
          <div className="w-full py-7 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-7">
            <div className="flex-1 pt-6 pb-px flex flex-col justify-start items-start gap-2.5">
              <div className="text-indigo-600 text-xs font-bold font-sans uppercase tracking-wide">
                GLOBAL HEADQUARTERS
              </div>
              <p className="text-neutral-300 text-xs font-normal font-sans leading-5">
                1401 21st Street, Suite R Sacramento,
                <br />
                CA 95811 United States
              </p>
            </div>
            <div className="flex-1 pt-6 pb-px flex flex-col justify-start items-start gap-2.5">
              <div className="text-indigo-600 text-xs font-bold font-sans uppercase tracking-wide">
                EUROPEAN HEADQUARTERS
              </div>
              <p className="text-neutral-300 text-xs font-normal font-sans leading-5">
                167-169 Great Portland Street, 5th Floor
                <br />
                London W1W 5PF United Kingdom
              </p>
            </div>
          </div>

          {/* Service & Regulatory Information */}
          <div className="w-full py-6 border-t border-slate-800 flex flex-col justify-start items-start gap-2">
            <div className="pt-7 flex flex-col justify-start items-start">
              <div className="text-zinc-400 text-xs font-bold font-sans uppercase leading-5 tracking-wide">
                SERVICE &amp; REGULATORY INFORMATION
              </div>
            </div>
            <div className="pt-[1.59px] pb-px flex flex-col justify-start items-start">
              <p className="text-gray-500 text-xs font-medium font-mono leading-5">
                &#123;Full legal entity name&#125; is a company registered in &#123;registration jurisdiction&#125; under company number &#123;company number&#125;. Registered office: &#123;registered office address&#125;.<br />
                Where applicable: licensed by &#123;licensing authority&#125;, operator licence number &#123;licence number&#125;.
              </p>
            </div>
            <div className="flex flex-col justify-start items-start">
              <p className="text-zinc-400 text-xs font-normal font-sans leading-5">
                Global and European Headquarters shown above are corporate-location labels only and are not automatically the registered office or licensed-operator address. This block renders the approved statutory disclosure for each live market once Legal confirms it — it is not published as live legal copy until then.
              </p>
            </div>
          </div>

          {/* Copyright & Bottom Links */}
          <div className="w-full pt-6 border-t border-slate-800 flex flex-col justify-start items-start gap-4">
            <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex flex-col justify-start items-start gap-1">
                <div className="text-zinc-400 text-xs font-normal font-sans">
                  © 2026 Zoiko Rides. A Zoiko Group business. All rights reserved.
                </div>
                <div className="text-zinc-400 text-xs font-normal font-sans">
                  Zoiko Rides services are provided subject to the service model, licensing requirements, terms and availability applicable in each market.
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3.5">
                <div className="text-zinc-400 text-xs font-semibold font-sans">
                  EN-GB
                </div>
                <button
                  type="button"
                  onClick={scrollToTop}
                  suppressHydrationWarning
                  className="text-center text-yellow-500 text-xs font-semibold font-sans hover:text-yellow-400 transition-colors cursor-pointer"
                >
                  Back to top ↑
                </button>
              </div>
            </div>

            <div className="w-full flex flex-wrap items-center gap-x-4 gap-y-2">
              {BOTTOM_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-zinc-400 text-xs font-normal font-sans hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

