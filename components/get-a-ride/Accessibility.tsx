"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.08,
      ease: "easeOut",
    },
  }),
};

const accessibilityOptions = [
  {
    icon: "/images/get-a-ride/mobility-equipment.png",
    title: "Mobility & equipment",
    description: "Matched to real vehicle capability.",
  },
  {
    icon: "/images/get-a-ride/service-animals.png",
    title: "Service animals",
    description: "Declared where supported.",
  },
  {
    icon: "/images/get-a-ride/communication.png",
    title: "Communication",
    description: "Set driver contact preferences.",
  },
  {
    icon: "/images/get-a-ride/unavailable.png",
    title: "If unavailable",
    description: "Clear next step, no dead end.",
  },
];

export default function Accessibility() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-10 px-5 sm:px-8 md:px-12 lg:flex-row lg:items-center lg:gap-8 lg:px-16 xl:px-36">

        {/* LEFT CONTENT */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="w-full py-2 lg:w-1/2 lg:max-w-[560px]"
        >
          {/* Label */}
          <p className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            ACCESSIBILITY
          </p>

          {/* Heading */}
          <h2 className="mt-3 max-w-[471px] font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Assistance, matched to your trip
          </h2>

          {/* Text */}
          <div className="mt-5 max-w-[535px] space-y-3.5">
            <p className="font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              Add wheelchair access, service animal or other assistance
              requirements before you confirm — we&apos;ll match them against
              real vehicle and driver capability, not a single checkbox.
            </p>

            <p className="pb-2 font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              If a capability isn&apos;t available for your trip, we&apos;ll say
              so clearly and offer a real alternative.
            </p>

            {/* Button */}
            <button
              type="button"
              className="inline-flex rounded-full bg-blue-600 px-6 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
            >
              Add assistance requirements
            </button>
          </div>
        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="w-full rounded-[20px] bg-stone-100 px-5 py-8 sm:px-8 sm:py-10 lg:w-1/2 lg:max-w-[588px] lg:px-10 lg:pb-10 lg:pt-16"
        >
          {/* 2 x 2 GRID */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {accessibilityOptions.map((option, index) => (
              <motion.div
                key={option.title}
                custom={index}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                className="group rounded-[10px] bg-white p-4 outline outline-1 outline-stone-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Icon */}
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={option.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="pt-[5px] font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900">
                  {option.title}
                </h3>

                {/* Description */}
                <p className="font-['Inter'] text-xs font-normal leading-4 text-zinc-600">
                  {option.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}