import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/shared/SocialIcons";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

const COLUMNS: FooterColumn[] = [
  {
    title: "Ride",
    links: [
      { label: "Get a ride", href: "/ride" },
      { label: "Schedule a ride", href: "/ride/schedule" },
      { label: "Ride options", href: "/ride/options" },
      { label: "Airport rides", href: "/ride/airport" },
      { label: "How it works", href: "/ride/how-it-works" },
      { label: "Download the app", href: "/app" },
    ],
  },
  {
    title: "Drive",
    links: [
      { label: "Start driving", href: "/drive" },
      { label: "Driver requirements", href: "/drive/requirements" },
      { label: "Vehicles", href: "/drive/vehicles" },
      { label: "Earnings & payments", href: "/drive/earnings" },
      { label: "Fleet partners", href: "/drive/fleets" },
    ],
  },
  {
    title: "Business",
    links: [
      { label: "Business overview", href: "/business" },
      { label: "Solutions", href: "/business/solutions" },
      { label: "Pricing", href: "/business/pricing" },
      { label: "Resources", href: "/business/resources" },
      { label: "Business sign in", href: "/business/sign-in" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Contact", href: "/contact" },
      { label: "Group website", href: "/" },
    ],
  },
  {
    title: "Legal & support",
    links: [
      { label: "Safety", href: "/safety" },
      { label: "Help center", href: "/help" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Accessibility", href: "/legal/accessibility" },
      { label: "Regulatory disclosures", href: "/legal/regulatory" },
    ],
  },
];

const SOCIALS = [
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
];

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:gap-8 lg:grid-cols-[1.1fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center rounded-xl bg-white px-4 py-2.5">
              <Image
                src="/logo.png"
                alt="Zoiko Rides"
                width={798}
                height={136}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Your ride, right when you need it. Available in select markets.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  Global headquarters
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  1401 21st Street, Suite R
                  <br />
                  Sacramento, CA 95811, United States
                </p>
              </div>
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  European headquarters
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  167-169 Great Portland Street, 5th Floor
                  <br />
                  London W1W 5PF, United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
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
                      className="block whitespace-nowrap text-sm text-white/60 transition-colors duration-150 hover:text-brand-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © {currentYear} Zoiko Rides. A Zoiko Group business. Ride availability, pricing and
            features vary by city.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {["Terms", "Privacy", "Accessibility", "Cookie settings"].map((label) => (
              <Link
                key={label}
                href={`/legal/${label.toLowerCase().replace(" ", "-")}`}
                className="whitespace-nowrap text-xs text-white/50 transition-colors hover:text-brand-blue"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
