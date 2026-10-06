"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Car, Compass, Calendar, Headphones, ArrowRight, CarFrontIcon, MapPin } from "lucide-react";

const actionCards = [
  {
    title: "Book a business ride",
    description: "For yourself, an employee or someone you book for.",
    icon: CarFrontIcon,
    iconBg: "bg-indigo-50 text-[#2563EB]",
    borderAccent: "border-[#FDE047]/60 hover:border-[#2563EB]",
    href: "/create-business-account",
  },
  {
    title: "Trips & live journeys",
    description: "See upcoming and in-progress rides.",
    icon: MapPin,
    iconBg: "bg-gray-100 text-[#2563EB]",
    borderAccent: "border-orange-200/60 hover:border-[#2563EB]",
    href: "/create-business-account",
  },
  {
    title: "Scheduled travel",
    description: "Rides booked ahead or on repeat.",
    icon: Calendar,
    iconBg: "bg-gray-100 text-[#2563EB]",
    borderAccent: "border-orange-200/60 hover:border-[#2563EB]",
    href: "/schedule-ride",
  },
  {
    title: "Business support",
    description: "Help with a ride or booking.",
    icon: Headphones,
    iconBg: "bg-gray-100 text-[#2563EB]",
    borderAccent: "border-orange-200/60 hover:border-[#2563EB]",
    href: "/business-support",
  },
];

export default function AccountActionsSection() {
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
      className={`w-full bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <div className="flex flex-col items-start">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Take action in your Business account
          </h2>
          <p className="mt-3 max-w-[710px] font-['Inter'] text-base font-normal leading-7 text-[#334155]">
            Booking, tracking and changing rides all happen in signed-in tools.
            Nothing on this page changes a booking.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {actionCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link
                key={idx}
                href={card.href}
                className={`group flex flex-col justify-between rounded-[20px] border ${card.borderAccent} bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7`}
              >
                <div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconBg} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 font-['Space_Grotesk'] text-xl font-bold leading-7 text-[#0B1528] group-hover:text-[#2563EB] transition-colors">
                    {card.title}
                  </h3>

                  <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center font-['Inter'] text-sm font-semibold text-[#2563EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span>Open</span>
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
