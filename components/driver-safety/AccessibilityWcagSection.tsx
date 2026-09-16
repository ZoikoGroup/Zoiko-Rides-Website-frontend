"use client";
import Image from "next/image";

const accessibilityFeatures = [
  {
    title: "Large target",
    description: "A generously sized, easy-to-reach trigger.",
  },
  {
    title: "Keyboard & screen reader",
    description: "Full operation with visible focus and status announcements.",
  },
  {
    title: "Non-color state",
    description: "Every state is readable without relying on color alone.",
  },
  {
    title: "Reduced motion",
    description: "No essential flashing or pulsing animation.",
  },
];

export default function AccessibilityWcagSection() {
  return (
    <section className="relative w-full bg-zinc-950 py-20 sm:py-24">
      {/* Background Accent */}<div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/driver-safety/Section - PRIVACY + ACCESSIBILITY.png"
          alt="Driver Safety"
          fill
          priority
          className="object-cover mix-blend-luminosity"
          sizes="100vw"
        />
        <div className="absolute inset-0 " />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <div className="flex max-w-[760px] flex-col items-center gap-3 text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Accessibility
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built to WCAG 2.2 AA
          </h2>
          <p className="font-sans text-base leading-relaxed text-neutral-300">
            The safety trigger works for everyone, on any input method.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {accessibilityFeatures.map((item, index) => {
            return (
              <div
                key={index}
                className="flex flex-col justify-start gap-3 rounded-2xl border border-slate-800 bg-gray-900/90 p-7 shadow-lg transition-all duration-300 hover:border-slate-700 hover:bg-gray-900"
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
