"use client";

import Image from "next/image";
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
      <section className="relative bg-brand-navy text-white">
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/images/home/hero-bg.webp" alt="" fill priority className="object-cover" />
          <div  />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pb-40 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <ScrollReveal>
              <p className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-blue">
                Zoiko Rides
              </p>
              <h1 className="mt-4 max-w-xl font-heading text-4xl font-bold uppercase leading-[1.1] sm:text-5xl">
                Your ride.
                <br />
                <span className="relative inline-block pb-2">
                  Right when you
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-brand-blue"
                  />
                </span>
                <br />
                Need it.
              </h1>
              <p className="mt-6 max-w-md text-white/70">
                Request a ride in minutes, or schedule one for later. Tell us where you&apos;re
                headed and we&apos;ll show you what&apos;s actually available near your pickup
                point.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="overflow-hidden rounded-2xl bg-[#F5F4F1] text-brand-navy shadow-2xl shadow-black/30">
                <div className="flex gap-1 bg-[#fff] px-1.5 pt-1.5">
                  <button
                    type="button"
                    onClick={() => setTab("now")}
                    className={`flex-1 rounded-t-xl py-2.5 text-sm font-semibold transition-colors ${
                      tab === "now" ? "bg-[#F5F4F1] text-brand-navy" : "text-brand-navy/40"
                    }`}
                  >
                    Ride now
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("schedule")}
                    className={`flex-1 rounded-t-xl py-2.5 text-sm font-semibold transition-colors ${
                      tab === "schedule" ? "bg-[#F5F4F1] text-brand-navy" : "text-brand-navy/40"
                    }`}
                  >
                    Schedule
                  </button>
                </div>

                <div className="p-4">
                  <div className="divide-y divide-brand-navy/10 rounded-xl border border-brand-navy/10">
                    <div className="flex items-start gap-3 px-4 py-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-navy/30" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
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
                          className="mt-1 w-full text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-3 px-4 py-3">
                      <Flag className="mt-1 h-4 w-4 shrink-0 text-brand-navy/30" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-navy/40">
                          Destination
                        </p>
                        <input
                          placeholder="Where to?"
                          className="mt-1 w-full text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-3 w-full rounded-xl bg-brand-blue py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
                  >
                    Find a ride
                  </button>

                  <p className="mt-3 px-1 text-center text-xs leading-relaxed text-brand-navy/40">
                    Ride options and fares are shown after you add a destination — nothing is
                    booked until you confirm.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f4f1] pb-16 lg:pb-20">
        <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:-mt-15 lg:px-8">
          <ScrollReveal delay={0.2} className="rounded-3xl bg-white p-8 shadow-xl shadow-black/10 sm:p-10">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
