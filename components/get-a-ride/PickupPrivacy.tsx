"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { MapPin } from "lucide-react";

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

const mapReveal: Variants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function PickupPrivacy() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-10 px-5 sm:px-8 md:px-12 lg:flex-row lg:items-center lg:gap-14 lg:px-16 xl:px-36">

        {/* LEFT CONTENT */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="flex w-full flex-1 flex-col items-start gap-3"
        >
          {/* LABEL */}
          <p className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            PICKUP &amp; PRIVACY
          </p>

          {/* HEADING */}
          <h2 className="max-w-[460px] font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            You&apos;re always in control
            <br className="hidden sm:block" />
            of your location
          </h2>

          {/* DESCRIPTION */}
          <p className="max-w-[460px] font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            Manual entry always works — location permission is optional and
            only requested after you explicitly tap &quot;Use my location.&quot;
            A map is a helpful extra, never the only way to set your trip.
          </p>

          {/* PICKUP CARD */}
          <div className="mt-2 w-full max-w-[535px] rounded-[20px] bg-stone-100 px-5 py-7 sm:px-7 sm:py-10">
            <div className="rounded-[10px] bg-white px-4 py-3 outline outline-1 outline-stone-200 transition-all duration-300 hover:shadow-md">
              
              {/* PICKUP LABEL */}
              <div className="flex h-4 items-center gap-2">
                <MapPin
                  size={13}
                  strokeWidth={1.5}
                  className="text-blue-600"
                />

                <span className="font-['Space_Grotesk'] text-xs font-bold leading-4 tracking-tight text-zinc-500">
                  PICKUP
                </span>
              </div>

              {/* ADDRESS */}
              <p className="pt-1 font-['Space_Grotesk'] text-base font-medium leading-6 text-zinc-900">
                123 Sample Street
              </p>

              {/* DRIVER NOTE */}
              <button
                type="button"
                className="mt-1 font-['Space_Grotesk'] text-xs font-semibold leading-4 text-blue-600 transition-colors duration-200 hover:text-blue-800"
              >
                Edit or add a note for your driver
              </button>
            </div>
          </div>
        </motion.div>

        {/* RIGHT MAP */}
        <motion.div
          variants={mapReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="relative h-[280px] w-full flex-1 overflow-hidden rounded-[20px] sm:h-[320px]"
        >
          {/* MAP IMAGE */}
          <Image
            src="/images/get-a-ride/pickup-privacy-map.png"
            alt="Map showing pickup location"
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />

          {/* OPTIONAL MAP MESSAGE */}
          <div className="absolute bottom-4 left-1/2 w-[calc(100%-32px)] max-w-[512px] -translate-x-1/2 rounded-[10px] bg-white/90 px-4 py-3 backdrop-blur-sm">
            <p className="text-center font-['Inter'] text-xs font-normal leading-5 text-zinc-500">
              Map is optional — every action here also works as plain text.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}