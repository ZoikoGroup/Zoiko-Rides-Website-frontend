"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

interface GetStartedHeroProps {
  onSearch?: (query: string) => void;
}

export default function GetStartedHero({ onSearch }: GetStartedHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
    const target = document.getElementById("find-resource");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const stepsBadges = [
    { num: "1", label: "Account" },
    { num: "2", label: "Admins" },
    { num: "3", label: "Travelers" },
    { num: "4", label: "Defaults" },
    { num: "5", label: "Next steps" },
  ];

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden bg-[#0B1528] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_514px] lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[53px] lg:leading-[1.1]">
              Get started
            </h1>

            <p className="mt-4 max-w-[520px] font-['Inter'] text-base font-normal leading-7 text-[#BFDBFE]">
              Set up your Business account, invite your first travelers and
              configure defaults.
            </p>

            {/* Search Input Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-6 flex w-full max-w-[580px] items-center gap-2.5 rounded-full bg-white p-1.5 pl-5 shadow-lg"
            >
              <Search className="h-5 w-5 shrink-0 text-gray-500" strokeWidth={1.8} />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Get started resources"
                className="min-w-0 flex-1 bg-transparent font-['Inter'] text-sm font-medium text-gray-900 outline-none placeholder:text-gray-500 sm:text-base"
              />

              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#2563EB] px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-md"
              >
                Search
              </button>
            </form>

            {/* Browse link */}
            <Link
              href="/business-resources"
              className="mt-5 font-['Inter'] text-base font-semibold leading-6 text-white underline underline-offset-4 transition-colors hover:text-blue-300"
            >
              Browse all Business Resources
            </Link>

            {/* Micro disclaimer */}
            <p className="mt-4 max-w-[520px] font-['Inter'] text-xs font-normal leading-5 text-gray-400">
              Guidance shown here is source-approved and task-scoped.
              Account-specific setup actions may require sign-in.
            </p>
          </div>

          {/* Right Column - Image with floating step badges */}
          <div className="group relative w-full overflow-hidden rounded-3xl">
            <div className="relative h-[380px] w-full overflow-hidden rounded-3xl sm:h-[440px]">
              <Image
                src="/images/get-started-resources/Two colleagues in the back of a business ride.png"
                alt="Two colleagues in the back of a business ride"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 514px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Floating Step Badges */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 sm:gap-2.5">
                {stepsBadges.map((badge) => (
                  <a
                    key={badge.num}
                    href="#five-steps"
                    className="flex items-center gap-1.5 rounded-full bg-[#0B1528]/85 px-3 py-1.5 backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:bg-[#2563EB]"
                  >
                    <span className="font-['Inter'] text-xs font-semibold text-white">
                      {badge.num} {badge.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
