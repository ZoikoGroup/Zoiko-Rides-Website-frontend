import Link from "next/link";

const links = [
  {
    href: "/where-we-ride-coverage-area",
    emoji: "🗺️",
    title: "Coverage area",
    description:
      "See the full published service footprint and check if we operate near you.",
  },
  {
    href: "/airports-served",
    emoji: "✈️",
    title: "Airports",
    description:
      "Book rides to and from major airports with dedicated pickup zones and rules.",
  },
  {
    href: "/where-we-ride-drive-locally",
    emoji: "🚗",
    title: "Drive locally",
    description: "Earn money driving for Zoiko Rides in your area.",
  },
  {
    href: "/where-we-ride/join-waitlist",
    emoji: "⏰",
    title: "Join the waitlist",
    description:
      "Interested but not served yet? Let us know and we'll reach out when we expand.",
  },
  {
    href: "/where-we-ride-launch-market",
    emoji: "🚀",
    title: "Launch market",
    description: "See where Zoiko Rides is launching and available next.",
  },
];

export default function RelatedDestinationsSection() {
  return (
    <section className="order-10 w-full bg-white py-8 lg:hidden">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-6 sm:px-10">
        <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937]">
          Explore more Where We Ride destinations
        </h2>

        <div className="flex w-full flex-col gap-8">
          {links.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8"
            >
              <div className="flex size-[50px] items-center justify-center rounded-xl bg-[#2563eb]/10">
                <span className="text-3xl leading-none" aria-hidden>
                  {link.emoji}
                </span>
              </div>
              <h3 className="pt-6 font-['Space_Grotesk'] text-[17.6px] font-semibold leading-[28.16px] text-[#1f2937]">
                {link.title}
              </h3>
              <p className="pt-2 font-['Inter'] text-base leading-[25.6px] text-[#111827]">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
