"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const receiptItems = [
  {
    title: "Currency, tax & rounding",
    description: (
      <>
        Set by your trip&apos;s jurisdiction and policy — not chosen or
        adjusted on this page.
        <br className="hidden sm:block" />
        Your live quote and receipt always show the governing treatment for
        your trip.
      </>
    ),
    button: "Rider support",
    href: "/rider-support",
  },
  {
    title: "Receipt evidence",
    description: (
      <>
        After your trip, your receipt is the authoritative record of what was
        charged and
        <br className="hidden sm:block" />
        why — including any post-trip adjustment.
      </>
    ),
    button: "View receipt",
    href: "/payments",
  },
];

export default function Receipt() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sample-receipt"
      ref={sectionRef}
      className={`overflow-hidden bg-white px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-24 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6">

        {/* HEADER */}
        <div className="flex flex-col items-start gap-3.5">
          <div>
            <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
              CURRENCY &amp; RECEIPT
            </p>

            <h2 className="mt-2 max-w-[850px] text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Your quote and receipt are authoritative.
            </h2>
          </div>

          <p className="max-w-[600px] text-base leading-6 text-slate-600">
            This page never recalculates or restates your actual numbers.
          </p>
        </div>

        {/* CONTENT CARD */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 p-5 sm:p-7 lg:grid-cols-2 lg:gap-7">
          {receiptItems.map((item, index) => (
            <ReceiptCard
              key={item.title}
              title={item.title}
              description={item.description}
              button={item.button}
              href={item.href}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReceiptCard({
  title,
  description,
  button,
  href,
  index,
}: {
  title: string;
  description: React.ReactNode;
  button: string;
  href: string;
  index: number;
}) {
  return (
    <div
      className="group flex flex-col items-start gap-1.5 transition-transform duration-500 hover:-translate-y-1"
      style={{
        transitionDelay: `${index * 80}ms`,
      }}
    >
      {/* TITLE */}
      <h3 className="text-base font-bold leading-6 text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="pb-2 text-sm leading-5 text-slate-600">
        {description}
      </p>

      {/* BUTTON */}
      <Link
        href={href}
        className="rounded-full border border-gray-900 px-5 py-2.5 text-sm font-bold leading-6 text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-md"
      >
        {button}
      </Link>
    </div>
  );
}