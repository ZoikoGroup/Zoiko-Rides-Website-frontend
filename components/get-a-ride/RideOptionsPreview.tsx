"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const rideOptions = [
  {
    image: "/images/get-a-ride/standard.png",
    status: "Usually available",
    statusStyle: "bg-emerald-50 text-blue-600",
    name: "Standard",
    description: "Everyday ride that fits up to 4.",
    seats: "4 SEATS",
  },
  {
    image: "/images/get-a-ride/comfort.png",
    status: "Usually available",
    statusStyle: "bg-emerald-50 text-blue-600",
    name: "Comfort",
    description: "Newer vehicle, extra legroom.",
    seats: "4 SEATS",
  },
  {
    image: "/images/get-a-ride/xl.png",
    status: "Varies by area",
    statusStyle: "bg-orange-100 text-yellow-700",
    name: "XL",
    description: "Extra room for groups or luggage.",
    seats: "6 SEATS",
  },
  {
    image: "/images/get-a-ride/accessible.png",
    status: "On request",
    statusStyle: "bg-gray-200 text-zinc-500",
    name: "Accessible",
    description: "Ramp/lift, requested in advance.",
    seats: "RAMP / LIFT",
  },
];

/* Header / button reveal */
const reveal: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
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

/* Staggered card reveal */
const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.08,
      ease: "easeOut",
    },
  }),
};

export default function RideOptionsPreview() {
  return (
    <section className="w-full bg-stone-100 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-36">
        {/* Header */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="mb-8 lg:mb-10"
        >
          <p className="mb-3 font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            RIDE OPTIONS
          </p>

          <h2 className="max-w-[520px] font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10">
            A preview of what&apos;s typically available
          </h2>

          <p className="mt-4 max-w-[751px] font-['Inter'] text-sm font-normal leading-6 text-zinc-600 sm:text-base sm:leading-7">
            Actual eligible options, capacity and current price are confirmed
            for your specific trip.
          </p>
        </motion.div>

        {/* Ride Option Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rideOptions.map((ride, index) => (
            <motion.article
              key={ride.name}
              custom={index}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="group overflow-hidden rounded-2xl bg-white outline outline-1 outline-stone-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-100 sm:h-40">
                <Image
                  src={ride.image}
                  alt={`${ride.name} ride option`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-col items-start gap-[5px] p-4">
                {/* Status */}
                <span
                  className={`rounded-full px-3.5 py-1.5 font-['Space_Grotesk'] text-xs font-bold leading-4 tracking-tight ${ride.statusStyle}`}
                >
                  {ride.status}
                </span>

                {/* Title */}
                <h3 className="pt-[5px] font-['Space_Grotesk'] text-base font-bold leading-6 text-zinc-900">
                  {ride.name}
                </h3>

                {/* Description */}
                <p className="font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-600">
                  {ride.description}
                </p>

                {/* Capacity */}
                <p className="pt-[3px] font-['Space_Grotesk'] text-xs font-bold leading-4 tracking-tight text-zinc-500">
                  {ride.seats}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* See All Button */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            className="rounded-full px-6 py-3.5 font-['Space_Grotesk'] text-base font-semibold text-zinc-900 outline outline-1 outline-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white hover:shadow-md"
          >
            See all ride options
          </button>
        </motion.div>
      </div>
    </section>
  );
}