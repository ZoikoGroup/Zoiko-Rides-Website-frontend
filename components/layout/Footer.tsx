"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/shared/SocialIcons";
import { AppStoreBadge, GooglePlayBadge } from "@/components/shared/StoreBadges";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

const COLUMNS: FooterColumn[] = [
  {
    title: "Ride",
    links: [
      { label: "Get a ride", href: "/ride" },
      { label: "How it works", href: "/ride/how-it-works" },
      { label: "Download app", href: "/app" },
      { label: "Fare & quote guide", href: "/ride/fare-guide" },
      { label: "Rider support", href: "/help/rider-support" },
    ],
  },
  {
    title: "Ride options",
    links: [
      { label: "Live market products", href: "/ride/options" },
      { label: "Compare ride options", href: "/ride/options/compare" },
    ],
  },
  {
    title: "Schedule & airports",
    links: [
      { label: "Schedule a ride", href: "/ride/schedule" },
      { label: "Airport rides", href: "/ride/airport" },
      { label: "Pickup guide", href: "/ride/airport/pickup-guide" },
      { label: "Airports served", href: "/ride/airport/served" },
    ],
  },
  {
    title: "Drive",
    links: [
      { label: "Start driving", href: "/drive" },
      { label: "How driving works", href: "/drive/how-it-works" },
      { label: "Application", href: "/drive/apply" },
      { label: "Requirements", href: "/driver-requirements" },
    ],
  },
  {
    title: "Driver resources",
    links: [
      { label: "Driver app", href: "/drive/app" },
      { label: "Safety", href: "/safety/driver-safety" },
      { label: "Earnings & payments", href: "/earnings-and-payments" },
      { label: "Account", href: "/drive/account" },
      { label: "Support", href: "/drive/support" },
    ],
  },
  {
    title: "Fleets & partners",
    links: [
      { label: "Fleet operators", href: "/fleets-and-transport-partners" },
      { label: "Transport partners", href: "/fleets-and-transport-partners" },
      { label: "Requirements", href: "/drive/fleets/requirements" },
      { label: "Enquiries", href: "/drive/fleets/enquiries" },
      { label: "Support", href: "/drive/fleets/support" },
    ],
  },
  {
    title: "Business",
    links: [
      { label: "Business overview", href: "/business-overview" },
      { label: "Employee travel", href: "/business/employee-travel" },
      { label: "Guest travel", href: "/business/guest-travel" },
      { label: "Airport travel", href: "/business/airport-travel" },
      { label: "Support", href: "/business/support" },
      { label: "Talk to sales", href: "/business/contact-sales" },
    ],
  },
  {
    title: "Safety & accessibility",
    links: [
      { label: "Safety overview", href: "/safety" },
      { label: "Rider safety", href: "/safety/rider-safety" },
      { label: "Driver safety", href: "/safety/driver-safety" },
      { label: "Accessibility", href: "/legal/accessibility" },
      { label: "Community guidelines", href: "/safety/community-guidelines" },
      { label: "Report an issue", href: "/safety/report" },
    ],
  },
  {
    title: "Where we ride",
    links: [
      { label: "Launch market", href: "/locations/launch-market" },
      { label: "Coverage area", href: "/locations" },
      { label: "Airports", href: "/ride/airport" },
      { label: "Ride locally", href: "/locations/ride" },
      { label: "Drive locally", href: "/locations/drive" },
      { label: "Join waitlist", href: "/locations/waitlist" },
    ],
  },
  {
    title: "Help & support",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Rider support", href: "/help/rider-support" },
      { label: "Driver support", href: "/help/driver-support" },
      { label: "Lost item", href: "/help/lost-item" },
      { label: "Payments", href: "/help/payments" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Contact", href: "/contact" },
      { label: "Group website", href: "/" },
    ],
  },
  {
    title: "Legal & privacy",
    links: [
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Cookie settings", href: "/legal/cookie-settings" },
      { label: "Accessibility statement", href: "/legal/accessibility" },
      { label: "Regulatory disclosures", href: "/legal/regulatory" },
      { label: "Intellectual property", href: "/legal/intellectual-property" },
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
  { label: "Terms", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Cookie settings", href: "/legal/cookie-settings" },
  { label: "Accessibility", href: "/legal/accessibility" },
  { label: "Regulatory disclosures", href: "/legal/regulatory" },
  { label: "Community Guidelines", href: "/safety/community-guidelines" },
  { label: "Intellectual Property", href: "/legal/intellectual-property" },
];

const currentYear = new Date().getFullYear();

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <Link href="/" className="inline-flex items-center rounded-xl bg-white px-4 py-2.5">
            <Image
              src="/logo.png"
              alt="Zoiko Rides"
              width={798}
              height={136}
              className="h-7 w-auto"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Your ride, right when you need it. The footer below is the full extension of the top
            navigation — every rider, driver, business, safety and support journey continues
            here, alongside company and legal information.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="font-heading text-xs font-semibold uppercase tracking-wide text-white">
                {column.title}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="block text-sm text-white/60 transition-colors duration-150 hover:text-brand-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 sm:grid-cols-2">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-wide text-white">
              Get the app
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <AppStoreBadge variant="outline" />
              <GooglePlayBadge variant="outline" />
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src="/images/home/qr-code.png"
                  alt="Scan to download the Zoiko Rides app"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-wide text-white">
              Follow Zoiko Rides
            </p>
            <div className="mt-4 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-blue"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-2">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-wide text-brand-purple">
              Global headquarters
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              1401 21st Street, Suite R, Sacramento,
              <br />
              CA 95811 United States
            </p>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-wide text-brand-purple">
              European headquarters
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              167-169 Great Portland Street, 5th Floor
              <br />
              London W1W 5PF United Kingdom
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl text-xs leading-relaxed text-white/40">
            © {currentYear} Zoiko Rides. A Zoiko Group business.
            <br />
            Zoiko Rides is a trading name for Zoiko Mobility Inc, a wholly owned subsidiary of
            Zoiko Group Inc. | Headquartered at 1401 21st Street, Suite R, Sacramento, CA 95811,
            USA.
          </p>
          <div className="flex shrink-0 items-center gap-6 text-xs">
            <span className="text-white/50">EN-GB</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 font-semibold text-brand-orange transition-colors hover:text-brand-orange/80"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          {BOTTOM_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-xs text-white/50 transition-colors hover:text-brand-blue"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
