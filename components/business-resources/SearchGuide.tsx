"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

const filters = [
  "All tasks",
  "Audience: Admins",
  "Audience: Travelers",
  "Type: Guide",
  "Type: Video",
];

const states = [
  {
    title: "No results",
    description:
      "We couldn't find a current match. Try different terms, or browse resources by task instead.",
  },
  {
    title: "Search unavailable",
    description:
      "Search isn't responding right now. Your query is saved — retry, or browse resources by task.",
  },
  {
    title: "Loading",
    description: "Searching current Business resources…",
  },
];

export default function SearchGuide() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All tasks");

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleSearch = () => {
    console.log("Search:", query, "Filter:", activeFilter);
  };

  const handleClear = () => {
    setQuery("");
    setActiveFilter("All tasks");
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F5F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-6">

        {/* Header */}
        <div
          className={`
            flex flex-col gap-3
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          <div className="flex flex-col gap-3.5">

            {/* Label */}
            <p className="font-['Inter'] text-xs font-semibold leading-5 tracking-tight text-[#2563EB]">
              SEARCH
            </p>

            {/* Heading */}
            <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
              Search guidance in your own words
            </h2>
          </div>

          {/* Description */}
          <p className="max-w-[770px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Search only looks through public, indexed resources — never your
            organization&apos;s private or account data.
          </p>
        </div>

        {/* Search Box */}
        <div
          className={`
            rounded-2xl
            border border-[#E5E7EB]
            bg-transparent
            p-4 pb-6 sm:p-5 sm:pb-6
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="
              flex flex-col gap-3
              rounded-2xl
              border border-[#E5E7EB]
              bg-white
              px-4 py-3
              shadow-[0px_12px_30px_rgba(0,0,0,0.12)]
              transition-all duration-300
              focus-within:border-[#93C5FD]
              focus-within:shadow-[0px_16px_35px_rgba(37,99,235,0.12)]
              sm:flex-row sm:items-center sm:px-5 sm:py-4
            "
          >
            {/* Search Icon */}
            <Search
              size={20}
              strokeWidth={1.8}
              className="hidden shrink-0 text-[#111827] sm:block"
            />

            {/* Input */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Search
                size={20}
                strokeWidth={1.8}
                className="shrink-0 text-[#111827] sm:hidden"
              />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Try "set an approval limit" or "add a guest ride"'
                className="
                  min-w-0 flex-1
                  bg-transparent
                  font-['Inter']
                  text-sm
                  font-normal
                  leading-6
                  text-[#111827]
                  outline-none
                  placeholder:text-[#64748B]
                  sm:text-base
                "
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="
                    shrink-0
                    rounded-full
                    p-1
                    text-[#64748B]
                    transition-colors
                    hover:bg-[#F1F5F9]
                    hover:text-[#111827]
                  "
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="
                w-full shrink-0
                rounded-full
                bg-[#2563EB]
                px-5 py-2.5
                font-['Inter']
                text-sm
                font-semibold
                leading-5
                text-white
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-[#1D4ED8]
                hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)]
                active:translate-y-0
                sm:w-auto
              "
            >
              Search
            </button>
          </form>

          {/* Filters */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            {filters.map((filter) => {
              const active = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`
                    rounded-full
                    border
                    px-4 py-2
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-5
                    transition-all duration-200
                    sm:text-sm
                    ${
                      active
                        ? "border-[#111827] bg-[#111827] text-white shadow-sm"
                        : "border-[#E5E7EB] bg-transparent text-[#475569] hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:bg-white hover:text-[#111827]"
                    }
                  `}
                >
                  {filter}
                </button>
              );
            })}

            {/* Clear Filters */}
            <button
              type="button"
              onClick={handleClear}
              className="
                rounded-full
                border border-[#E5E7EB]
                px-4 py-2
                font-['Inter']
                text-xs
                font-semibold
                leading-5
                text-[#475569]
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-[#CBD5E1]
                hover:bg-white
                hover:text-[#111827]
                sm:text-sm
              "
            >
              Clear filters
            </button>
          </div>

          {/* Result Information */}
          <p className="mt-4 font-['Inter'] text-xs font-normal leading-5 text-[#475569]">
            Showing current, source-approved results only.
          </p>

          {/* Search States */}
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {states.map((state, index) => (
              <div
                key={state.title}
                className={`
                  group
                  rounded-xl
                  border border-[#E5E7EB]
                  bg-transparent
                  px-4 py-3.5
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#CBD5E1]
                  hover:bg-white
                  hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)]
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: visible
                    ? `${300 + index * 100}ms`
                    : "0ms",
                }}
              >
                <h3 className="font-['Inter'] text-sm font-bold leading-5 text-[#111827]">
                  {state.title}
                </h3>

                <p className="mt-1 font-['Inter'] text-xs font-normal leading-5 text-[#475569]">
                  {state.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}