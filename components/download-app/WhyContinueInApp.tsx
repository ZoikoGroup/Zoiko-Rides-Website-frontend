"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    title: "Continue on the go",
    description: (
      <>
        Pick up your ride planning on your phone,
        <br className="hidden sm:block" />
        wherever you are.
      </>
    ),
    icon: "/images/download-app/continue-on-the-go.png",
  },
  {
    title: "Faster next time",
    description: (
      <>
        Your app stays ready for whenever you need a
        <br className="hidden sm:block" />
        ride next.
      </>
    ),
    icon: "/images/download-app/faster-next-time.png",
  },
  {
    title: "Safety features on hand",
    description: (
      <>
        Where supported, in-trip safety tools travel with
        <br className="hidden sm:block" />
        you on mobile.
      </>
    ),
    icon: "/images/download-app/safety-features.png",
  },
];

export default function WhyContinueInApp() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-5 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-36">
        {/* =========================================================
            HEADER
        ========================================================== */}
        <div className="flex w-full flex-col items-start">
          {/* LABEL */}
          <div
            className={`
              flex w-full flex-col items-start
              transition-all duration-700 ease-out
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }
            `}
          >
            <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              WHY CONTINUE IN THE APP
            </span>
          </div>

          {/* TITLE */}
          <div
            className={`
              mt-3.5 max-w-[560px]
              transition-all duration-800 ease-out
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }
            `}
            style={{
              transitionDelay: isVisible ? "100ms" : "0ms",
            }}
          >
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              The same trip, made mobile
            </h2>
          </div>
        </div>

        {/* =========================================================
            FEATURE CARDS
        ========================================================== */}
        <div className="grid w-full grid-cols-1 gap-5 pt-3.5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`
                group
                flex w-full
                flex-col
                items-start
                gap-[5.1px]
                rounded-2xl
                bg-white
                p-6
                outline outline-1
                outline-offset-[-1px]
                outline-stone-200
                transition-all duration-900 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }
                hover:-translate-y-1.5
                hover:border-stone-300
                hover:shadow-[0px_20px_45px_-30px_rgba(0,0,0,0.3)]
                motion-reduce:transform-none
                motion-reduce:transition-none
              `}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 150}ms`
                  : "0ms",
              }}
            >
              {/* =================================================
                  ICON
              ================================================== */}
              <div
                className="
                  flex
                  h-9 w-9
                  items-center
                  justify-center
                  rounded-[10px]
                  bg-emerald-50
                  transition-all duration-300
                  group-hover:scale-110
                  group-hover:bg-emerald-100
                "
              >
                <img
                  src={feature.icon}
                  alt=""
                  className="
                    h-4 w-4
                    object-contain
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* =================================================
                  TITLE
              ================================================== */}
              <div className="flex w-full flex-col items-start pt-2">
                <h3 className="w-full font-['Space_Grotesk'] text-base font-bold leading-6 text-zinc-900 transition-colors duration-300 group-hover:text-blue-600">
                  {feature.title}
                </h3>
              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}
              <div className="flex w-full flex-col items-start">
                <p className="w-full font-['Space_Grotesk'] text-sm font-normal leading-5 text-zinc-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================
            FOOTNOTE
        ========================================================== */}
        <div
          className={`
            flex w-full flex-col items-start
            transition-all duration-700 ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }
          `}
          style={{
            transitionDelay: isVisible ? "850ms" : "0ms",
          }}
        >
          <p className="font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-500">
            Features can vary by platform, app version and region.
          </p>
        </div>
      </div>
    </section>
  );
}