"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function DriverRequirements() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden font-['Space_Grotesk']"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/driver-requirements/hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[650px] w-full max-w-[1280px] items-center px-5 py-14 sm:px-8 md:px-10 lg:px-12 xl:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_510px] lg:gap-14">
          {/* LEFT CONTENT */}
          <div
            className={`flex flex-col items-start transition-all duration-1000 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="h-4" />

            <p className="mb-4 text-xs font-semibold leading-5 tracking-tight text-yellow-500">
              DRIVER REQUIREMENTS
            </p>

            <h2 className="max-w-[560px] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[52px]">
              Know what you need
              <br />
              before you apply.
            </h2>

            {/* Yellow line */}
            <div className="my-5 h-1 w-[84px] bg-yellow-500" />

            <p className="max-w-[520px] text-sm font-normal leading-6 text-slate-300 sm:text-base sm:leading-7">
              Requirements vary by market and operating model. Choose
              <br className="hidden sm:block" />
              where you want to drive to understand the categories of
              <br className="hidden sm:block" />
              requirements before starting your driver application.
            </p>

            {/* Buttons */}
            <div
              className={`mt-7 flex w-full flex-col gap-3 transition-all delay-150 duration-700 ease-out sm:w-auto sm:flex-row ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <Link
                href="#req-glance"
                className="group inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(36,93,255,0.4)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-[0_18px_30px_-10px_rgba(36,93,255,0.5)] sm:px-8 sm:text-base"
              >
                <span className="transition-all duration-300 group-hover:tracking-wide">
                  Check Requirements
                </span>
              </Link>

              <Link
                href="/start-driving"
                className="inline-flex items-center justify-center rounded-full border border-white/80 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-zinc-900 sm:px-8 sm:text-base"
              >
                Start Driving
              </Link>
            </div>

            {/* Sign in */}
            <Link
              href="/driver-resources-account"
              className={`mt-5 inline-block text-sm font-medium leading-5 text-white/90 transition-all delay-200 duration-700 hover:text-yellow-500 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              Already started your application? Driver Sign In →
            </Link>
          </div>

          {/* RIGHT CARD */}
          <div
            className={`transition-all delay-200 duration-1000 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <MarketCheckCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   MARKET CHECK CARD
===================================================== */

function MarketCheckCard() {
  const [location, setLocation] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const canCheck =
    location.trim() !== "" &&
    country !== "" &&
    city !== "";

  const handleCountryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setCountry(e.target.value);
    setCity("");
  };

  const handleCheckRequirements = () => {
    if (!canCheck) return;

    console.log({
      location,
      country,
      city,
    });
  };

  return (
    <div className="group w-full rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.55)] sm:p-7">
      {/* Heading */}
      <div>
        <h3 className="text-xl font-semibold leading-8 text-zinc-900">
          Check Your Market
        </h3>

        <p className="mt-0.5 text-sm font-normal leading-5 text-zinc-500">
          Find out what you&apos;ll need to drive in your area
        </p>
      </div>

      {/* Form */}
      <div className="mt-6 flex flex-col gap-3.5">
        {/* SEARCH */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="drive-location"
            className="text-xs font-bold leading-4 tracking-tight text-zinc-700"
          >
            Where do you want to drive?
          </label>

          <div className="group/input flex min-h-[46px] items-center rounded-[10px] border border-stone-200 px-4 transition-all duration-300 hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="mr-2.5 shrink-0 text-blue-600"
            >
              <circle
                cx="6"
                cy="6"
                r="3.8"
                stroke="currentColor"
                strokeWidth="1.3"
              />

              <path
                d="M9 9l3 3"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>

            <input
              id="drive-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search city or country"
              autoComplete="off"
              className="w-full bg-transparent text-sm leading-6 text-zinc-900 outline-none placeholder:text-gray-400"
            />

            {location && (
              <button
                type="button"
                onClick={() => setLocation("")}
                className="ml-2 shrink-0 text-zinc-400 transition-colors hover:text-zinc-700"
                aria-label="Clear location"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M3.5 3.5l7 7M10.5 3.5l-7 7"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>

          {location && (
            <p className="px-1 text-xs font-normal text-blue-600">
              Searching for{" "}
              <span className="font-semibold">{location}</span>
            </p>
          )}
        </div>

        {/* COUNTRY */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="country"
            className="text-xs font-bold leading-4 tracking-tight text-zinc-700"
          >
            Country
          </label>

          <div className="relative">
            <select
              id="country"
              value={country}
              onChange={handleCountryChange}
              className={`min-h-[46px] w-full appearance-none rounded-[10px] border border-stone-200 bg-white px-4 pr-10 text-sm outline-none transition-all duration-300 hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 ${
                country ? "text-zinc-900" : "text-gray-400"
              }`}
            >
              <option value="">Select country</option>

              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Canada">Canada</option>
            </select>

            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
            >
              <path
                d="M3.5 5.25L7 8.75L10.5 5.25"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* CITY */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="city"
            className="text-xs font-bold leading-4 tracking-tight text-zinc-700"
          >
            City
          </label>

          <div className="relative">
            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={!country}
              className={`min-h-[46px] w-full appearance-none rounded-[10px] border border-stone-200 bg-white px-4 pr-10 text-sm outline-none transition-all duration-300 hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-300 ${
                city ? "text-zinc-900" : "text-gray-400"
              }`}
            >
              <option value="">
                {country ? "Select city" : "Select country first"}
              </option>

              {country === "India" && (
                <>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Chennai">Chennai</option>
                </>
              )}

              {country === "United States" && (
                <>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                </>
              )}

              {country === "United Kingdom" && (
                <>
                  <option value="London">London</option>
                  <option value="Manchester">Manchester</option>
                  <option value="Birmingham">Birmingham</option>
                </>
              )}

              {country === "Australia" && (
                <>
                  <option value="Sydney">Sydney</option>
                  <option value="Melbourne">Melbourne</option>
                  <option value="Brisbane">Brisbane</option>
                </>
              )}

              {country === "Canada" && (
                <>
                  <option value="Toronto">Toronto</option>
                  <option value="Vancouver">Vancouver</option>
                  <option value="Montreal">Montreal</option>
                </>
              )}
            </select>

            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
            >
              <path
                d="M3.5 5.25L7 8.75L10.5 5.25"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Applications Open */}
      <div className="mt-5 inline-flex rounded-xl bg-emerald-100 px-3 py-1.5 transition-all duration-300 group-hover:-translate-y-0.5">
        <span className="text-xs font-semibold leading-4 text-emerald-700">
          Applications Open
        </span>
      </div>

      {/* CTA */}
      <button
        type="button"
        disabled={!canCheck}
        onClick={handleCheckRequirements}
        className={`group/button mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-sm font-semibold transition-all duration-300 ${
          canCheck
            ? "bg-blue-600 text-white hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
            : "cursor-not-allowed bg-blue-600/40 text-white/80"
        }`}
      >
        <span>Check Requirements for Your Market</span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`transition-transform duration-300 ${
            canCheck ? "group-hover/button:translate-x-1" : ""
          }`}
        >
          <path
            d="M3.3 8h9.4M9 4.7L12.3 8 9 11.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}