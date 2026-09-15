"use client";

import { motion, type Variants } from "framer-motion";

const tripDetails = [
  {
    title: "Trip Information",
    description:
      "All key details are shown before you accept, including pickup location, destination, and estimated earnings so you can make informed decisions.",
  },
  {
    title: "Visibility & Privacy",
    description:
      "Pickup and destination visibility depends on your market. You always have the option to decline trips that don't work for you.",
  },
  {
    title: "Estimated Earnings",
    description:
      "Estimates are based on trip distance and expected time. Actual earnings may vary based on route conditions and any applicable promotions.",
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

const cardVariants: Variants = {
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

export default function Accept() {
  return (
    <section className="w-full bg-bg px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto w-full max-w-[1168px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <h2 className="text-3xl font-bold leading-10 text-[#0B2341] sm:text-4xl">
            Before You Accept a Trip
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {tripDetails.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: {
                  duration: 0.25,
                  ease: "easeOut",
                },
              }}
              className="group flex min-h-[220px] flex-col rounded-2xl border border-[#E5E7EB] bg-white p-7 transition-shadow duration-300 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold leading-7 text-[#0B2341]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm font-normal leading-6 text-[#667085]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}