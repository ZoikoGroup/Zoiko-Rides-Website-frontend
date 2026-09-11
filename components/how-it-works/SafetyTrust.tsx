"use client";

import { useEffect, useRef, useState } from "react";

const cards = [
  {
    title: "Safety & emergency",
    description:
      "An emergency path lives on every active trip, separate from general Help — so it's never buried in an FAQ.",
    points: [
      "Dedicated SOS/emergency access on every trip",
      "Clearly separate from non-emergency support",
    ],
    button: "Emergency help",
    type: "emergency",
  },
  {
    title: "Privacy & trust",
    description:
      "Your location and trip data are used for the purpose of your ride — governed, minimized, and never sold.",
    points: [
      "Purpose-limited use of trip & location data",
      "Masked contact between rider and driver",
    ],
    button: "Help & support",
    type: "privacy",
  },
];

function SafetyIcon({ type }: { type: string }) {
  if (type === "emergency") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 3.5L22 20.5C22.35 21.15 21.88 21.95 21.14 21.95H4.86C4.12 21.95 3.65 21.15 4 20.5L13 3.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <path
          d="M13 9V14.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <circle
          cx="13"
          cy="18"
          r="1.15"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13 3.2L20.5 6.1V11.7C20.5 16.55 17.45 20.7 13 22.35C8.55 20.7 5.5 16.55 5.5 11.7V6.1L13 3.2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M9.7 13L11.9 15.2L16.5 10.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ type }: { type: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        type === "emergency"
          ? "text-yellow-500"
          : "text-blue-400"
      }
    >
      <path
        d="M3.1 7.8L6.1 10.3L11.9 4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SafetyTrust() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20 font-['Space_Grotesk'] sm:py-24"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/how-it-works/bg.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* ================= HEADER ================= */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-gray-400">
            Safety &amp; Trust
          </p>

          <h2 className="mt-3.5 max-w-[600px] text-3xl font-bold leading-10 tracking-tight text-white sm:text-4xl">
            Built in, not bolted on
          </h2>
        </div>

        {/* ================= TWO CARDS ================= */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {cards.map((card, index) => {
            const emergency = card.type === "emergency";

            return (
              <article
                key={card.title}
                className={`group relative min-w-0 overflow-hidden rounded-[20px] border p-6 transition-all duration-700 ease-out sm:p-8 ${
                  emergency
                    ? "border-yellow-500/30 bg-gradient-to-br from-orange-950 to-zinc-900 hover:border-yellow-500/60"
                    : "border-gray-800 bg-gray-900 hover:border-gray-700"
                } ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                {/* Subtle glow */}
                {emergency && (
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-yellow-500/5 blur-3xl transition-all duration-700 group-hover:bg-yellow-500/10" />
                )}

                <div className="relative flex h-full flex-col">
                  {/* ================= TITLE ================= */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${
                        emergency
                          ? "bg-yellow-500/20 text-yellow-500"
                          : "bg-blue-400/20 text-blue-400"
                      }`}
                    >
                      <SafetyIcon type={card.type} />
                    </div>

                    <h3 className="text-xl font-bold leading-6 text-white">
                      {card.title}
                    </h3>
                  </div>

                  {/* ================= DESCRIPTION ================= */}
                  <p className="mt-4 max-w-[700px] text-sm font-normal leading-5 text-neutral-300">
                    {card.description}
                  </p>

                  {/* ================= POINTS ================= */}
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-normal leading-5 text-slate-300"
                      >
                        <span className="mt-0.5 shrink-0">
                          <CheckIcon type={card.type} />
                        </span>

                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* ================= BUTTON ================= */}
                  <div className="mt-6">
                    <button
                      type="button"
                      className={`rounded-full px-6 py-3.5 text-base transition-all duration-300 active:translate-y-0 ${
                        emergency
                          ? "bg-yellow-500 font-bold text-orange-950 hover:-translate-y-1 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/20"
                          : "border border-white/50 font-semibold text-white hover:-translate-y-1 hover:border-white hover:bg-white/10"
                      }`}
                    >
                      {card.button}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}