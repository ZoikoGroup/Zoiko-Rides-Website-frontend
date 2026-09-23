import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, PillButton, SectionTitle } from "@/components/shared/SectionUI";

const items = [
  {
    title: "Upcoming rides",
    description: "Scheduled trips you can review or change.",
    href: "/schedule-ride",
  },
  {
    title: "Ride history",
    description: "Past trips, receipts and ratings.",
    href: "/payments",
  },
  {
    title: "Get help with a ride",
    description: "Jump straight to support for a specific trip.",
    href: "/rider-support",
  },
];

export default function RideYourRides() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="order-2 flex justify-center lg:order-1">
          <img
            src="/images/ride/your-rides.webp"
            alt="App screen showing upcoming rides, ride history and help"
            className="h-auto w-50 drop-shadow-xl sm:w-55"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>Signed in</Eyebrow>
          <SectionTitle>Your rides, in one place</SectionTitle>

          <ul className="flex w-full flex-col gap-3">
            {items.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[#e8e4dc] bg-white px-5 py-4 transition-all duration-300 hover:border-[#9db2ff] hover:shadow-md"
                >
                  <div>
                    <h3 className="font-['Inter'] text-sm font-bold leading-6 text-[#0f1a2e]">
                      {item.title}
                    </h3>
                    <p className="font-['Inter'] text-xs leading-5 text-[#6b6f78]">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-[#6b6f78] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>

          <PillButton href="/download-app" variant="outline" className="px-5 py-2.5 text-sm">
            Sign in
          </PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
