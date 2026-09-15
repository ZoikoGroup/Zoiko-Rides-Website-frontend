"use client";

import Image from "next/image";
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
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* LEFT CONTENT */}
        <div
          className={`
            flex flex-col items-start gap-3.5
            transition-all
            duration-700
            ease-out
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }
          `}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
            GET THE APP
          </p>

          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            The web experience
            <br />
            carries over — the app just
            <br />
            keeps it moving
          </h2>

          <p className="max-w-xl text-sm leading-6 text-zinc-600 sm:text-base">
            Plan and book right here in the browser. If you switch to
            the Zoiko app, your quote, guidance and assignment are
            re-checked fresh — never carried over as stale data.
          </p>
        </div>

        {/* RIGHT APP CARD */}
        <div
          className={`
            flex w-full flex-col items-center rounded-2xl
            border border-stone-200
            bg-white
            p-5
            transition-all
            duration-700
            ease-out
            hover:border-stone-300
            hover:shadow-lg
            ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }
          `}
          style={{
            transitionDelay: "180ms",
          }}
        >
          {/* QR Code */}
          <div className="relative h-28 w-28 overflow-hidden rounded-lg bg-zinc-900">
            <Image
              src="/images/airport-rides/qr-code.png"
              alt="Scan QR code to continue in the Zoiko app"
              fill
              sizes="112px"
              className="object-cover"
            />
          </div>

          {/* Scan Text */}
          <p className="mt-3.5 text-center text-xs leading-5 text-zinc-500">
            Scan to continue in the app
          </p>

          {/* Store Buttons */}
          <div className="pt-4">
            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href="#"
                className="
                  rounded-lg
                  bg-zinc-900
                  px-3.5
                  py-2
                  text-xs
                  font-normal
                  leading-4
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-zinc-800
                "
              >
                App Store
              </a>

              <a
                href="#"
                className="
                  rounded-lg
                  bg-zinc-900
                  px-3.5
                  py-2
                  text-xs
                  font-normal
                  leading-4
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-zinc-800
                "
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}