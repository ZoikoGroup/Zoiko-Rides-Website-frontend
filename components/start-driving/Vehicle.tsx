"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const vehicles = [
  {
    title: "Car",
    description:
      "Sedan, Hatchback, or SUV from recent model years",
    image: "/images/start-driving/car.png",
  },
  {
    title: "Bike",
    description:
      "Motorcycle or scooter with proper registration",
    image: "/images/start-driving/bike.png",
  },
  {
    title: "Auto Rickshaw",
    description:
      "Auto-rickshaw with valid permit and insurance",
    image: "/images/start-driving/auto-rickshaw.png",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Vehicle() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center gap-10 lg:flex-row lg:gap-14">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="w-full lg:flex-1"
        >
          {/* Heading */}
          <h2 className="text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl">
            Vehicle Eligibility
          </h2>

          {/* Vehicle List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-10 flex flex-col gap-5"
          >
            {vehicles.map((vehicle) => (
              <motion.div
                key={vehicle.title}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: {
                    duration: 0.2,
                    ease: "easeOut",
                  },
                }}
              >
                <Link
                  href="/vehicle-requirements"
                  className="group flex w-full items-center justify-between gap-5 rounded-2xl border border-[#E5E7EB] bg-[#F8F8F8] p-5 transition-all duration-300 hover:bg-white hover:shadow-md sm:p-6"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="text-base font-semibold leading-6 text-[#0B2341]">
                      {vehicle.title}
                    </h3>

                    <p className="text-xs font-normal leading-5 text-[#667085]">
                      {vehicle.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <span className="shrink-0 text-lg leading-7 text-[#245DFF] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Images */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="flex w-full flex-col gap-2 lg:flex-1"
        >
          {vehicles.map((vehicle) => (
            <motion.div
              key={vehicle.title}
              variants={itemVariants}
              className="group relative h-32 w-full overflow-hidden rounded-2xl bg-[#F1F3F5] sm:h-36"
            >
              <Image
                src={vehicle.image}
                alt={vehicle.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}