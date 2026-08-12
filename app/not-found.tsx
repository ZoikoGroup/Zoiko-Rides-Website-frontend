"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { SVGProps } from "react";

function CarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 56" fill="none" {...props}>
      <path
        d="M10 38c0-3 2-5 5-6l10-3 8-11c2-3 5-4 9-4h22c4 0 7 1.5 9 4l8 10 11 3c3 1 5 3 5 6v6c0 3-2 5-5 5h-4a10 10 0 0 1-20 0H39a10 10 0 0 1-20 0h-4c-3 0-5-2-5-5v-5Z"
        fill="#2457FF"
      />
      <path
        d="M35 25l5-8c1.5-2.3 3.6-3 6-3h10c2.4 0 4.5.7 6 3l5 8H35Z"
        fill="#0C1424"
        fillOpacity={0.85}
      />
      <circle cx="34" cy="44" r="7" fill="#0C1424" />
      <circle cx="34" cy="44" r="2.6" fill="#ffffff" />
      <circle cx="86" cy="44" r="7" fill="#0C1424" />
      <circle cx="86" cy="44" r="2.6" fill="#ffffff" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden bg-white px-4 py-20 text-center">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-blue"
      >
        Wrong turn
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 animate-bounce-slow font-heading text-[6rem] font-bold leading-none text-brand-navy sm:text-[8rem]"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 text-2xl font-semibold text-brand-navy sm:text-3xl"
      >
        Looks like this ride took a wrong turn.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 max-w-md text-brand-navy/60"
      >
        The page you&apos;re looking for isn&apos;t here. Let&apos;s get you back on route.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
        >
          Take me home
        </Link>
      </motion.div>

      <div className="relative mt-20 h-20 w-full max-w-3xl">
        <div
          aria-hidden
          className="absolute bottom-0 h-[3px] w-full animate-road"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(12,20,36,0.35) 0 20px, transparent 20px 40px)",
          }}
        />
        <motion.div
          className="absolute bottom-2"
          animate={{ left: ["-10%", "105%"] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
        >
          <CarIcon className="h-12 w-24 animate-drive" />
        </motion.div>
      </div>
    </section>
  );
}
