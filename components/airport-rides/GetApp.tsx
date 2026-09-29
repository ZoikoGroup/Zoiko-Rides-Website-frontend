"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function GetApp() {
  const sectionRef = useRef<HTMLElement | null>(null);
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
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden border-t border-stone-200 bg-white py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

        {/* LEFT CONTENT */}
        <div
          className={`flex flex-col items-start gap-2 transition-all duration-700 ease-out sm:gap-3.5 ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
            Get the app
          </p>

          <h2 className="max-w-xl text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            The web experience carries over — the app just keeps it moving
          </h2>

          <p className="max-w-xl font-['Inter'] text-xs leading-5 text-zinc-600 sm:text-base sm:leading-6">
            Plan and book right here in the browser. If you switch to the Zoiko
            app, your quote, guidance and assignment are re-checked fresh —
            never carried over as stale data.
          </p>
        </div>

        {/* RIGHT APP CARD */}
        <div
          className={`mx-auto flex w-full max-w-sm flex-col items-center rounded-[20px] border border-stone-200 bg-stone-50 p-6 shadow-sm transition-all duration-700 ease-out hover:border-stone-300 hover:shadow-lg sm:bg-white sm:p-7 lg:mx-0 lg:ml-auto ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-10 opacity-0"
          }`}
          style={{ transitionDelay: "180ms" }}
        >
          {/* Scan Text */}
          <p className="font-['Space_Grotesk'] text-center text-sm font-semibold text-zinc-900">
            Scan to continue in the app
          </p>

          {/* QR Code - No Border / No Box */}
          <div className="my-4 flex items-center justify-center">
            <img
              src="/images/airport-rides/SVG.svg"
              alt="Scan QR code to continue in the Zoiko app"
              className="size-24 object-contain"
            />
          </div>

          {/* Store Buttons */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {/* App Store */}
            <Link
              href="/download-app"
              className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-800"
            >
              <svg
                className="size-3.5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.85.94-2.93-.91.04-2.02.61-2.67 1.38-.58.67-1.09 1.77-.95 2.82 1.02.08 2.05-.51 2.68-1.27Z" />
              </svg>

              <span>App Store</span>
            </Link>

            {/* Google Play */}
            <Link
              href="/download-app"
              className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-800"
            >
              <svg
                className="size-3.5 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M3.609 1.814 13.792 12 3.61 22.186a2.02 2.02 0 0 1-.61-.318V2.132c.18-.12.387-.23.61-.318zm11.233 11.234 2.235-2.235-8.918-5.15 6.683 7.385zm2.235-4.096L19.5 10.35a1.99 1.99 0 0 1 0 3.3l-2.423 1.398-2.57-2.57 2.57-2.526zm-4.47 5.957 6.683 7.385-8.918-5.15 2.235-2.235z" />
              </svg>

              <span>Google Play</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}