"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldAlert, FileText, AlertTriangle } from "lucide-react";

export default function ActiveTripSafety() {
  const cards = [
    {
      title: "Safety action",
      description:
        "Your active trip exposes safety controls where implemented — never hidden behind a Help search.",
      icon: <ShieldAlert className="w-5 h-5 text-neutral-900" />,
    },
    {
      title: "Incident context",
      description:
        "Serious signals can attach trip, parties, vehicle, location and communications context — filtered by authorization and privacy.",
      icon: <FileText className="w-5 h-5 text-neutral-900" />,
    },
    {
      title: "Anomaly inputs",
      description:
        "Unexpected stops, route deviation or a crash-like signal can be triage inputs — never automatic guilt or disclosed thresholds.",
      icon: <AlertTriangle className="w-5 h-5 text-neutral-900" />,
    },
  ];

  return (
    <section id="active-trip-safety" className="w-full bg-[#F5F4F0] py-16 px-4 md:px-8 flex justify-center scroll-mt-20">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full overflow-hidden rounded-2xl shadow-md"
        >
          <Image
            src="/images/driver/3.png" 
            alt="Active trip safety discussion"
            width={600}
            height={450}
            className="w-full h-auto object-cover"
            priority
          />
        </motion.div>

        {/* Right Column: Content */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
              During a trip
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mt-2 mb-8">
              Active-trip safety, and where the lines are
            </h2>
          </motion.div>

          {/* Cards List */}
          <div className="flex flex-col gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-xl p-5 border border-neutral-200/60 shadow-sm transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div>
                    <h3 className="text-base font-semibold text-neutral-900">
                      {card.title}
                    </h3>
                    <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
