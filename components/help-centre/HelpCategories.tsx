import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const categories = [
  {
    title: "Rider Support",
    description: (
      <>
        Ride issues, receipts, scheduling and general
        <br />
        trip questions.
      </>
    ),
    image: "/images/help-centre/Support agent assisting a customer over a headset.png",
    href: "/rider-support",
  },
  {
    title: "Driver Support",
    description: "Driver app, trip issues and vehicle-related help.",
    image: "/images/help-centre/Driver's point of view for an employee ride.png",
    href: "/driver-support",
  },
  {
    title: "Payments & Pricing",
    description: (
      <>
        Payment methods, charges, refunds and
        <br />
        receipts.
      </>
    ),
    image: "/images/help-centre/Background - 2026-09-18T210016.037.png",
    href: "/payments",
  },
  {
    title: "Lost Item",
    description: (
      <>
        Report and try to recover something left in a
        <br />
        ride.
      </>
    ),
    image: "/images/help-centre/Background - 2026-09-18T210019.427.png",
    href: "/lost-item",
  },
  {
    title: "Accessibility",
    description: (
      <>
        Accessible ride options and requesting
        <br />
        assistance.
      </>
    ),
    image: "/images/accessibility/wheelchair-user-boarding-vehicle.jpg",
    href: "/accessibility",
  },
  {
    title: "Account & App",
    description: (
      <>
        Sign-in, account settings and app
        <br />
        troubleshooting.
      </>
    ),
    image: "/images/help-centre/Background - 2026-09-18T210022.773.png",
    href: "#account-help",
  },
];

export function HelpCategories() {
  return (
    <section className="w-full bg-stone-100 px-6 py-16 sm:px-12 lg:px-36">
      <ScrollReveal className="mx-auto mb-8 flex max-w-[640px] flex-col gap-3 pt-[3px]">
        <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
          GET STARTED
        </p>
        <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
          What can we help you with?
        </h2>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <ScrollReveal
            key={category.title}
            delay={0.05 * (index % 3)}
            className="overflow-hidden rounded-[20px] border border-stone-200 bg-white transition-shadow hover:shadow-lg"
          >
            <Link href={category.href} className="flex h-full flex-col">
              <div className="h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 px-5 py-5">
                <h3 className="text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                  {category.title}
                </h3>
                <p className="text-sm leading-5 text-zinc-600 font-['Inter']">
                  {category.description}
                </p>
                <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-blue-600 font-['Inter']">
                  Explore
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="m5 3.5 3.5 3.5L5 10.5"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
