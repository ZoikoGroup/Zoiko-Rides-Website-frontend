"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";

const requirements = [
  {
    title: "Identity Verification",
    description:
      "We use advanced identity verification technology to confirm your identity. You&apos;ll need a valid government-issued ID that matches the information on your application. The process takes just 2-3 minutes and is completed securely online.",
  },
  {
    title: "Licence Requirements",
    description:
      "You must have a valid driver's licence that meets the requirements for driving with Zoiko Rides. Your licence details will be checked during the application process.",
  },
  {
    title: "Background Checks",
    description:
      "A background check may be required as part of our driver screening process. This helps us maintain a safe and trusted platform for drivers and riders.",
  },
  {
    title: "Compliance Documents",
    description:
      "You'll need to provide the required documents to demonstrate that you and your vehicle meet all applicable local regulations and Zoiko Rides requirements.",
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

export default function Requirements() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-bg px-5 py-14 font-['Space_Grotesk'] sm:px-8 sm:py-16 md:px-12 lg:px-20 xl:px-36 xl:py-20">
      <div className="mx-auto flex w-full max-w-[1168px] flex-col items-center gap-10 lg:flex-row lg:gap-14">
        {/* Image */}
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
          <div className="group relative aspect-[550/400] w-full overflow-hidden rounded-[20px]">
            <Image
              src="/images/start-driving/driver-requirements.png"
              alt="Driver Requirements"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="w-full lg:flex-1"
        >
          {/* Heading */}
          <h2 className="text-3xl font-bold leading-tight text-[#0B2341] sm:text-4xl">
            Driver Requirements
          </h2>

          {/* Accordion */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-10 flex flex-col gap-3"
          >
            {requirements.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-200 hover:bg-gray-50"
                  >
                    <span className="text-base font-semibold leading-6 text-[#0B2341]">
                      {item.title}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 180 : 0,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: "easeOut",
                      }}
                      className="shrink-0 text-lg leading-7 text-[#667085]"
                    >
                      ▼
                    </motion.span>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-sm font-normal leading-6 text-[#667085]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}