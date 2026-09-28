"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Car,
  CarFrontIcon,
  Clock,
  Flag,
  Locate,
  LocateFixed,
  Lock,
  MapPin,
  Shield,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TRUST_BADGES = [
  { Icon: ShieldCheck, title: "Safe", subtitle: "Always" },
  { Icon: Clock, title: "Reliable", subtitle: "Every time" },
  { Icon: UserRound, title: "People", subtitle: "First" },
];

export function HeroSection() {
  const [tab, setTab] = useState<"now" | "schedule">("now");

  return (
    <section className="relative isolate bg-brand-navy text-white">
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="h-full w-full object-cover"
          src="/images/home/new-hero.mp4"
          poster="/images/home/hero-bg.webp"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-10 lg:pt-20">
        <ScrollReveal>
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-[#FFB100]">
            Zoiko Rides
          </p>
          <h1 className="mt-4 max-w-xl font-heading text-4xl font-bold uppercase leading-[1.1] sm:text-[56px]">
            Your ride.
            <br />
            Right when
            <br />
            You need it.
          </h1>
          <span aria-hidden className="mt-4 block h-1 w-50 rounded-full bg-[#FFB100]" />
          <p className="mt-4 max-w-md text-white/70">Ride in minutes, or schedule ahead.</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {TRUST_BADGES.map(({ Icon, title, subtitle }) => (
            <div key={title} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
                <Icon className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-white/60">{subtitle}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-10">
          <div className="overflow-hidden rounded-2xl bg-white text-brand-navy shadow-2xl shadow-black/30">
            <div className="flex flex-col lg:flex-row lg:items-stretch">
              <div className="flex flex-1 items-start gap-3 border-b border-brand-navy/10 px-5 py-4 lg:border-b-0 lg:border-r">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-navy/40">
                    Pickup
                  </p>
                  <input
                    placeholder="Enter pickup location"
                    className="mt-0.5 w-full text-sm text-brand-navy placeholder:text-brand-navy/40 focus:outline-none"
                  />
                  <button
                    type="button"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue transition-colors hover:text-brand-navy"
                  >
                    <LocateFixed className="h-3 w-3" />
                    Use current location
                  </button>
                </div>
              </div>

              <div className="flex flex-1 items-start gap-3 border-b border-brand-navy/10 px-5 py-4 lg:border-b-0 lg:border-r lg:items-center">
                <Flag className="mt-1 h-4 w-4 shrink-0 text-brand-blue lg:mt-0" />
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

              <div className="flex items-center gap-2 px-4 py-3 lg:py-0">
                <button
                  type="button"
                  onClick={() => setTab("now")}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    tab === "now"
                      ? "border-brand-blue text-brand-blue"
                      : "border-transparent bg-[#F5F4F1] text-brand-navy/50"
                  }`}
                >
                  <CarFrontIcon className="h-4 w-4" />
                  Ride now
                </button>
                <button
                  type="button"
                  onClick={() => setTab("schedule")}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    tab === "schedule"
                      ? "border-brand-blue text-brand-blue"
                      : "border-transparent bg-[#F5F4F1] text-brand-navy/50"
                  }`}
                >
                  <Calendar className="h-4 w-4" />
                  Schedule
                </button>
              </div>

              <div className="flex items-center p-3 lg:pl-0">
                <Link
                  href={tab === "schedule" ? "/schedule-ride" : "/ride-options"}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
                >
                  See ride options
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
{/* 
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-white/60">
            <Lock className="h-3.5 w-3.5" />
            You can review all options and prices before you choose.
          </p> */}
        </ScrollReveal>
      </div>
    </section>
  );
}
