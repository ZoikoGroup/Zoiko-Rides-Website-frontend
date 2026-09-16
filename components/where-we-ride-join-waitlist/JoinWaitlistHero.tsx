import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AVAILABILITY_LINKS = [
  { label: "Check current coverage", href: "/where-we-ride/coverage-area" },
  { label: "Ride locally", href: "/where-we-ride/ride-locally" },
  { label: "Drive locally", href: "/where-we-ride/drive-locally" },
];

export function JoinWaitlistHero() {
  return (
    <section className="w-full bg-white px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Copy */}
        <ScrollReveal className="flex w-full flex-1 flex-col gap-6 pb-12">
          <div className="flex flex-col gap-6">
            <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-[1.15] text-gray-800 md:text-5xl md:leading-[55px]">
              Join the waitlist for
              <br />
              future availability.
            </h1>
            <p className="max-w-[520px] pt-2 font-['Inter'] text-base font-normal leading-7 text-gray-900">
              Tell us the area you are interested in and how we may contact you
              about relevant Zoiko Rides availability.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-['Inter'] text-base font-medium leading-6 text-gray-900">
              Before joining, check current availability:
            </p>
            {AVAILABILITY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group inline-flex items-center gap-2 font-['Inter'] text-base font-medium leading-6 text-blue-600 hover:text-blue-700"
              >
                <span className="flex size-5 shrink-0 items-center justify-center">
                  <svg
                    className="size-5 text-blue-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <span className="group-hover:underline">{link.label}</span>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Right: Image panel */}
        <ScrollReveal
          delay={0.15}
          className="h-[500px] w-full flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/where-we-ride-airports/dd.png"
            alt="Zoiko Rides availability coming soon"
            className="size-full object-cover"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
