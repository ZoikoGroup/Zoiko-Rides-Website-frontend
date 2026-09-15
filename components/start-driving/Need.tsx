"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const requirements = [
  {
    title: "Identity Verification",
    description:
      "Valid government-issued ID to confirm your identity and eligibility.",
    image: "/images/start-driving/identity-verification.png",
  },
  {
    title: "Licence & Compliance",
    description:
      "Valid driver's license and compliance with local regulations.",
    image: "/images/start-driving/licence-compliance.png",
  },
  {
    title: "Eligible Vehicle",
    description:
      "A registered vehicle that meets our eligibility requirements.",
    image: "/images/start-driving/eligible-vehicle.png",
  },
  {
    title: "Bank Account & Payments",
    description:
      "Active bank account for receiving weekly payouts.",
    image: "/images/start-driving/bank-payments.png",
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
    y: 40,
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

export default function Need() {
  return (
    <section className="w-full bg-white px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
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
          <h2 className="text-3xl font-bold leading-tight text-[#0B2341] sm:text-4xl">
            What You&apos;ll Need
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
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {requirements.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: {
                  duration: 0.25,
                  ease: "easeOut",
                },
              }}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-zinc-200 to-slate-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-base font-semibold leading-6 text-[#0B2341]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm font-normal leading-5 text-[#667085]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}