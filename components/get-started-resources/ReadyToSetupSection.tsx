"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Users, UserPlus, Sliders, LogIn, ArrowRight, IdCard, SlidersHorizontal } from "lucide-react";

const actionCards = [
  {
    title: "Manage admins",
    description: "Choose who manages travel settings",
    icon: IdCard,
    href: "/business-employee-travel",
  },
  {
    title: "Invite travelers",
    description: "Add the first people to your account",
    icon: UserPlus,
    href: "/business-employee-travel",
  },
  {
    title: "Configure defaults",
    description: "Set booking rules in ride policies",
    icon: SlidersHorizontal,
    href: "/business-solutions",
  },
  {
    title: "Sign in to Business",
    description: "Go to your Business account",
    icon: LogIn,
    href: "/create-business-account",
  },
];

export default function ReadyToSetupSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#18181B] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[400px_1fr] lg:gap-14">
          {/* Left Column: Heading and info */}
          <div className="flex flex-col gap-4">
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Ready to set up your account?
            </h2>

            <p className="font-['Inter'] text-base font-normal leading-7 text-neutral-300">
              These actions happen in your Business account, not on this page. If
              your role can&apos;t do something, you&apos;ll be shown how to
              request access.
            </p>
          </div>

          {/* Right Column: 4 Action Cards */}
          <div className="flex flex-col gap-3">
            {actionCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className={`group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 ${
                    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{
                    transitionDelay: visible ? `${idx * 80}ms` : "0ms",
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* Icon container */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EA580C]/15 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5 text-[#F97316]" strokeWidth={1.8} />
                    </div>

                    {/* Text */}
                    <div className="flex flex-col">
                      <h3 className="font-['Space_Grotesk'] text-base font-bold text-white sm:text-lg">
                        {card.title}
                      </h3>
                      <p className="font-['Inter'] text-xs font-normal text-neutral-300 sm:text-sm">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="shrink-0 text-[#F97316] transition-transform duration-300 group-hover:translate-x-1.5">
                    <ArrowRight className="h-5 w-5" strokeWidth={2} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
