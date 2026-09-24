import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const categories = [
  {
    title: "Rider Support",
    description: (
      <>
        Ride issues, receipts, scheduling and general
        {" "}<br className="hidden xl:inline" />
        trip questions.
      </>
    ),
    image: "/images/help-centre/rider-support.png",
    href: "/rider-support",
  },
  {
    title: "Driver Support",
    description: "Driver app, trip issues and vehicle-related help.",
    image: "/images/help-centre/driver-support.png",
    href: "/driver-support",
  },
  {
    title: "Payments & Pricing",
    description: (
      <>
        Payment methods, charges, refunds and
        {" "}<br className="hidden xl:inline" />
        receipts.
      </>
    ),
    image: "/images/help-centre/payments-pricing.png",
    href: "/payments",
  },
  {
    title: "Lost Item",
    description: (
      <>
        Report and try to recover something left in a
        {" "}<br className="hidden xl:inline" />
        ride.
      </>
    ),
    image: "/images/help-centre/Interior.png",
    href: "/lost-item",
  },
  {
    title: "Accessibility",
    description: (
      <>
        Accessible ride options and requesting
        {" "}<br className="hidden xl:inline" />
        assistance.
      </>
    ),
    image: "/images/help-centre/wheelchair-user-boarding-vehicle.jpg",
    href: "/accessibility",
  },
  {
    title: "Account & App",
    description: (
      <>
        Sign-in, account settings and app
        {" "}<br className="hidden xl:inline" />
        troubleshooting.
      </>
    ),
    image: "/images/help-centre/Support agent assisting a customer over a headset.png",
    href: "#account-help",
  },
];

export function HelpCategories() {
  return (
    <section className="w-full bg-stone-100 px-6 py-[72px] sm:px-12 lg:px-16 xl:px-36">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <ScrollReveal className="flex flex-col gap-[13px]">
          <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
            GET STARTED
          </p>
          <h2 className="text-4xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk']">
            What can we help you with?
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                    <span>Explore</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0"
                    >
                      <path
                        d="M3.333 8h9.334M8.667 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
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
      </div>
    </section>
  );
}
