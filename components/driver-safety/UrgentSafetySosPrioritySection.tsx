"use client";
import Image from "next/image";
import { ArrowUpToLine, CheckCircle2, Clock, Shield, ShieldCheck, Zap } from "lucide-react";

const steps = [
  { step: "01", name: "Available", highlight: false },
  { step: "02", name: "Activating", highlight: true, tone: "blue" },
  { step: "03", name: "Acknowledged", highlight: true, tone: "blue" },
  { step: "04", name: "Context attached", highlight: false },
  { step: "05", name: "Triage active", highlight: false },
  { step: "06", name: "Escalated", highlight: false },
  { step: "07", name: "Follow-up", highlight: false },
  { step: "08", name: "Degraded", highlight: true, tone: "orange" },
];

const callouts = [
  {
    title: "No premature acknowledgment",
    description:
      "A loading state never implies help has already arrived. Acknowledgment shows only once the backend has actually accepted the signal.",
    icon: Clock,
  },
  {
    title: "Independent of general support",
    description:
      "Safety traffic keeps reserved capacity. A support or analytics outage never blocks the SOS path.",
    icon: Shield,
  },
  {
    title: "Context attached automatically",
    description:
      "Approved trip, vehicle and last-known-location context is sent with the trigger — a driver never has to retype it under stress.",
    icon: ArrowUpToLine,
  },
];

export default function UrgentSafetySosPrioritySection() {
  return (
    <section id="urgent-safety-sos" className="relative w-full bg-zinc-950 py-20 sm:py-24">
      {/* Subtle Glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
              <Image
                src="/images/driver-safety/SOS.png"
                alt="Driver Safety"
                fill
                priority
                className="object-cover mix-blend-luminosity"
                sizes="100vw"
              />
              <div className="absolute inset-0 " />
            </div>

      <div className="relative mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Urgent Safety · SOS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Driver Safety / SOS is the priority path
          </h2>
          <p className="font-sans text-base leading-relaxed text-neutral-300">
            The page explains it — the app executes it. SOS is reachable directly from an active trip, without going through Help Center search or general support.
          </p>
        </div>

        {/* 8-Step Workflow Horizontal Sequence */}
        <div className="w-full overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 shadow-xl">
          <div className="grid grid-cols-2 divide-x divide-y divide-zinc-700 sm:grid-cols-4 lg:grid-cols-8 lg:divide-y-0">
            {steps.map((item, index) => {
              const isBlue = item.highlight && item.tone === "blue";
              const isOrange = item.highlight && item.tone === "orange";

              return (
                <div
                  key={index}
                  className={`flex flex-col justify-between p-4 transition-colors ${
                    isBlue
                      ? "bg-blue-600/15"
                      : isOrange
                      ? "bg-orange-500/15"
                      : "bg-gray-900/80 hover:bg-gray-800/80"
                  }`}
                >
                  <span className="font-mono text-xs font-medium text-indigo-400">
                    {item.step}
                  </span>
                  <span className="mt-2 font-['Space_Grotesk'] text-sm font-semibold text-white">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Callout Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {callouts.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="flex flex-col justify-start gap-3 rounded-2xl border border-slate-800 bg-gray-900/90 p-7 shadow-lg transition-all duration-300 hover:border-slate-700 hover:bg-gray-900"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">
                  {card.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-gray-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
