"use client";

import { useEffect, useState, type SVGProps } from "react";

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g
      className="animate-wheel-spin"
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    >
      <circle cx={cx} cy={cy} r="10" fill="#0C1424" />
      <circle cx={cx} cy={cy} r="3.5" fill="#ffffff" />
      <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="#ffffff" strokeWidth="1.4" />
      <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="#ffffff" strokeWidth="1.4" />
    </g>
  );
}

function BikeIcon({
  withRider,
  ...props
}: SVGProps<SVGSVGElement> & { withRider?: boolean }) {
  return (
    <svg viewBox="0 0 100 58" fill="none" {...props}>
      <Wheel cx={16} cy={48} />
      <Wheel cx={72} cy={48} />
      <path
        d="M16 48 L38 32 L54 32 L72 48"
        stroke="#2457FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 32 L44 22 L56 22"
        stroke="#2457FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M56 22 L64 19" stroke="#180F2E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 38 L40 38" stroke="#180F2E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="60" cy="20" r="2.4" fill="#F4581E" />
      {withRider && (
        <g>
          <path d="M33 37 L47 15" stroke="#F4581E" strokeWidth="6" strokeLinecap="round" />
          <circle cx="49" cy="9" r="6" fill="#180F2E" />
          <path d="M42 21 L62 18" stroke="#180F2E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M35 37 L44 45" stroke="#180F2E" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

function PersonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 30 46" fill="none" {...props}>
      <circle cx="15" cy="8" r="6" fill="#180F2E" />
      <path d="M15 14 L15 30" stroke="#2457FF" strokeWidth="6" strokeLinecap="round" />
      <path d="M15 18 L8 27" stroke="#180F2E" strokeWidth="4" strokeLinecap="round" />
      <g style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }} className="animate-wave">
        <path d="M15 18 L24 8" stroke="#F4581E" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <path d="M15 30 L8 44" stroke="#180F2E" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M15 30 L22 44" stroke="#180F2E" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

function SignalLightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 72" fill="none" {...props}>
      <rect x="8" y="32" width="4" height="40" rx="1.5" fill="#0C1424" />
      <rect x="0.5" y="0.5" width="19" height="34" rx="5" fill="#0C1424" />
      <circle cx="10" cy="9" r="4.2" fill="#F4581E" className="animate-signal-red" />
      <circle cx="10" cy="18" r="4.2" fill="#FFC53D" className="animate-signal-yellow" />
      <circle cx="10" cy="27" r="4.2" fill="#22C55E" className="animate-signal-green" />
    </svg>
  );
}

const DISPLAY_MS = 3700;
const FADE_MS = 400;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimeout(() => setVisible(false), 0);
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
      className={`fixed inset-0 z-100 flex items-center justify-center bg-white transition-opacity duration-400 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative h-24 w-80 max-w-[85vw] sm:w-[26rem]">
        <div
          aria-hidden
          className="absolute bottom-0 h-[3px] w-full animate-road"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(12,20,36,0.35) 0 20px, transparent 20px 40px)",
          }}
        />

        <div className="absolute bottom-0 left-[38%] -translate-x-1/2 animate-person-wait">
          <PersonIcon className="h-14 w-9 animate-bounce-slow" />
        </div>

        <div className="absolute bottom-0 left-[78%] -translate-x-1/2">
          <SignalLightIcon className="h-[4.5rem] w-5" />
        </div>

        <div className="absolute bottom-0 animate-bike-cross" style={{ left: "-15%" }}>
          <div className="-translate-x-1/2 animate-drive">
            <div className="relative h-14 w-24">
              <BikeIcon className="absolute inset-0 h-14 w-24 animate-bike-fade-out" />
              <BikeIcon
                withRider
                className="absolute inset-0 h-14 w-24 animate-bike-fade-in"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
