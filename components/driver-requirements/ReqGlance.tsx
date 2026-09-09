"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const requirements = [
  {
    title: "Identity Verification",
    description:
      "Verify your identity with government-issued documentation",
    image: "/images/driver-requirements/identity-verification.png",
  },
  {
    title: "Driver Licence",
    description:
      "Valid driver's licence matching your application details",
    image: "/images/driver-requirements/driver-licence.png",
  },
  {
    title: "Vehicle Eligible",
    description:
      "Your vehicle must meet our safety and age standards",
    image: "/images/driver-requirements/vehicle-eligible.png",
  },
  {
    title: "Local Compliance",
    description:
      "Permissions and documents specific to your market",
    image: "/images/driver-requirements/local-compliance.png",
  },
  {
    title: "Account Safety",
    description:
      "Background checks and community safety protocols",
    image: "/images/driver-requirements/account-safety.png",
  },
];

export default function ReqGlance() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll(".requirement-card");
    const heading = section.querySelector(".requirements-heading");
    const description = section.querySelector(".requirements-description");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -70px 0px",
      }
    );

    if (heading) observer.observe(heading);
    if (description) observer.observe(description);

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-4">
        {/* Heading */}
        <div className="requirements-heading translate-y-6 opacity-0 transition-all duration-700 ease-out [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100">
          <h2 className="font-inter text-3xl font-bold leading-tight tracking-[-0.02em] text-[#102A43] sm:text-4xl sm:leading-10">
            Requirements at a glance
          </h2>
        </div>

        {/* Description */}
        <div className="requirements-description max-w-[700px] translate-y-6 opacity-0 transition-all delay-100 duration-700 ease-out [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100">
          <p className="font-inter text-sm font-normal leading-6 text-[#627D98] sm:text-base">
            These are the main categories you&apos;ll encounter. Specific
            requirements vary based on your location and the type of vehicle
            you plan to drive.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {requirements.map((item, index) => (
            <article
              key={item.title}
              className="requirement-card group translate-y-10 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white opacity-0 shadow-[0_1px_2px_rgba(16,42,67,0.03)] transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_16px_35px_rgba(16,42,67,0.10)] [&.is-visible]:translate-y-0 [&.is-visible]:opacity-100"
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Image */}
              <div className="relative h-[190px] w-full overflow-hidden bg-gradient-to-br from-zinc-200 to-slate-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle overlay on hover */}
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.03]" />
              </div>

              {/* Content */}
              <div className="flex min-h-[132px] flex-col gap-2 p-5">
                <h3 className="font-inter text-base font-semibold leading-6 text-[#102A43] transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="font-inter text-xs font-normal leading-5 text-[#627D98]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .font-inter {
          font-family: Inter, ui-sans-serif, system-ui, -apple-system,
            BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        @media (prefers-reduced-motion: reduce) {
          .requirement-card,
          .requirements-heading,
          .requirements-description,
          .requirement-card img {
            transition: none !important;
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}