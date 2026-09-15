"use client";

import { useEffect, useState, type SVGProps } from "react";

function BikeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 46" fill="none" {...props}>
      <circle cx="16" cy="34" r="10" fill="#0C1424" />
      <circle cx="16" cy="34" r="3.5" fill="#ffffff" />
      <circle cx="72" cy="34" r="10" fill="#0C1424" />
      <circle cx="72" cy="34" r="3.5" fill="#ffffff" />
      <path
        d="M16 34 L38 18 L54 18 L72 34"
        stroke="#2457FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 18 L44 8 L56 8"
        stroke="#2457FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M56 8 L64 5" stroke="#180F2E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 24 L40 24" stroke="#180F2E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="60" cy="6" r="2.4" fill="#F4581E" />
    </svg>
  );
}

const DISPLAY_MS = 1900;
const FADE_MS = 400;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const fadeTimer = setTimeout(() => setFading(true), DISPLAY_MS);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, DISPLAY_MS + FADE_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Zoiko Rides"
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-white transition-opacity duration-400 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="font-heading text-2xl font-bold text-brand-navy">
        Zoiko <span className="text-brand-blue">Rides</span>
      </span>

      <div className="relative mt-10 h-16 w-64 max-w-[70vw] sm:w-80">
        <div
          aria-hidden
          className="absolute bottom-0 h-[3px] w-full animate-road"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(12,20,36,0.35) 0 20px, transparent 20px 40px)",
          }}
        />
        <div className="absolute bottom-2 animate-bike-cross">
          <BikeIcon className="h-10 w-20 animate-drive" />
        </div>
      </div>
    </div>
  );
}
