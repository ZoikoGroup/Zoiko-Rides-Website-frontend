"use client";

import { useState } from "react";
import { Activity, Bell, Clock, Flag, MapPin, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TRUST_ITEMS = [
  {
    Icon: Shield,
    title: "Verified driver identity",
    description: "Drivers complete an identity verification step before they can accept trips.",
  },
  {
    Icon: Activity,
    title: "Live trip tracking",
    description: "Follow your route in real time from the moment your driver arrives.",
  },
  {
    Icon: Bell,
    title: "In-app support",
    description: "Reach support from inside the app during or after any trip.",
  },
  {
    Icon: Clock,
    title: "Clear, upfront trip info",
    description: "See your route, ETA and fare estimate before you confirm a ride.",
  },
];

export function HeroSection() {
  const [tab, setTab] = useState<"now" | "schedule">("now");

  return (
    <>
      <section className="relative isolate bg-brand-navy text-white lg:min-h-[560px]">
        <div className="absolute inset-0 overflow-hidden">
          <video
            className="h-full w-full object-cover"
            src="/images/home/Creating_website_hero_banner_video_202608121114.mp4"
            poster="/images/home/hero-bg.webp"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <ScrollReveal>
            <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-orange">
              Zoiko Rides
            </p>
            <h1 className="mt-4 max-w-xl font-heading text-4xl font-bold uppercase leading-[1.1] sm:text-[66px]">
              Your ride.
              <br />
              <span className="relative inline-block pb-2">
                Right when you
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-brand-orange"
                />
              </span>
              <br />
              Need it.
            </h1>
            <p className="mt-6 max-w-md text-white/70">
              Request a ride in minutes, or schedule one for later.
            </p>
          </ScrollReveal>
        </div>

        <div className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-8 lg:pb-0 lg:pt-0 lg:translate-y-1/2">
          <div className="flex justify-center">
            <ScrollReveal delay={0.15} className="w-full max-w-4xl">
              <div className="overflow-hidden rounded-2xl bg-white text-brand-navy shadow-2xl shadow-black/30 lg:rounded-[15px]">
                <div className="flex flex-col divide-y divide-brand-navy/10 lg:flex-row lg:items-stretch lg:divide-x lg:divide-y-0">
                  <div className="flex flex-1 items-start gap-3 px-5 py-3.5 lg:items-center">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-navy/30 lg:mt-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-navy/40">
                          Pickup
                        </p>
                        <button
                          type="button"
                          className="text-xs font-semibold text-brand-blue transition-colors hover:text-brand-navy"
                        >
                          Current
                        </button>
                      </div>
                      <input
                        placeholder="Enter pickup location"
                        className="mt-0.5 w-full text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 items-start gap-3 px-5 py-3.5 lg:items-center">
                    <Flag className="mt-1 h-4 w-4 shrink-0 text-brand-navy/30 lg:mt-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-navy/40">
                        Destination
                      </p>
                      <input
                        placeholder="Where to?"
                        className="mt-0.5 w-full text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-center px-4 py-3 lg:py-0">
                    <div className="flex gap-1 rounded-full bg-[#F5F4F1] p-1">
                      <button
                        type="button"
                        onClick={() => setTab("now")}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                          tab === "now"
                            ? "bg-white text-brand-navy shadow-sm"
                            : "text-brand-navy/40"
                        }`}
                      >
                        Now
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab("schedule")}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                          tab === "schedule"
                            ? "bg-white text-brand-navy shadow-sm"
                            : "text-brand-navy/40"
                        }`}
                      >
                        Schedule
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center p-2 lg:pl-0">
                    <button
                      type="button"
                      className="w-full whitespace-nowrap rounded-full bg-brand-blue px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
                    >
                      Find a ride
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f4f1] pb-14 pt-10 lg:pb-16 lg:pt-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0.25} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(({ Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-brand-navy">{title}</p>
                  <p className="mt-1 text-sm text-brand-navy/60">{description}</p>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
