"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, MapPin, ChevronDown, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const POPULAR_CITIES = [
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Mumbai",
  "Delhi",
  "Chennai",
];

const AVAILABLE_CITIES = [
  { name: "Bengaluru", state: "Karnataka" },
  { name: "Hyderabad", state: "Telangana" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Delhi NCR", state: "Delhi" },
  { name: "Chennai", state: "Tamil Nadu" },
  { name: "Nagpur", state: "Maharashtra" },
  { name: "Ahmedabad", state: "Gujarat (Coming Soon)" },
  { name: "Jaipur", state: "Rajasthan (Coming Soon)" },
  { name: "Kolkata", state: "West Bengal (Coming Soon)" },
  { name: "Lucknow", state: "Uttar Pradesh (Coming Soon)" },
];

export function LocationsHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [selectedCity, setSelectedCity] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    const target = searchQuery.trim() || selectedCity;
    if (!target) {
      setStatusMessage("Please enter or select a city to check availability.");
      return;
    }

    const cityLower = target.toLowerCase();
    const isAvailable = [
      "bengaluru",
      "bangalore",
      "hyderabad",
      "pune",
      "mumbai",
      "delhi",
      "delhi ncr",
      "chennai",
      "nagpur",
    ].some((c) => cityLower.includes(c));

    if (isAvailable) {
      setStatusMessage(`Great news! Zoiko Rides is active and available in ${target}.`);
    } else {
      setStatusMessage(`Zoiko is expanding to ${target} soon! Stay tuned.`);
    }
  };

  const handleCityPillClick = (city: string) => {
    setSelectedCity(city);
    setSearchQuery(city);
    setStatusMessage(`Great news! Zoiko Rides is active and available in ${city}.`);
  };

  return (
    <section className="relative min-h-[680px] overflow-hidden py-20 lg:py-28 text-white flex items-center">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/locations/Hero Section.png"
          alt="Zoiko Cities Skyline"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-148 from-zinc-900/30 via-zinc-900/5 via 38% to-zinc-900/90 to 70%" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[60px] font-sans">
                Find Zoiko Rides in
                <br />
                your city.
              </h1>

              <p className="mt-6 max-w-xl text-base font-normal leading-relaxed text-white/85 sm:text-lg sm:leading-8 font-sans">
                Discover where Zoiko operates, explore ride options available in
                your city, and see whether you can book a ride, schedule ahead,
                or start driving in your location.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: Search & Availability Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={0.15}>
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-900 border border-slate-100">
                <form onSubmit={handleCheckAvailability} className="space-y-4">
                  {/* Search City Input */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Search City or Area
                    </label>
                    <div className="relative flex items-center">
                      <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Enter city name..."
                        className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#245DFF] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Country and City Selects */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Country
                      </label>
                      <div className="relative">
                        <select
                          value={selectedCountry}
                          onChange={(e) => setSelectedCountry(e.target.value)}
                          aria-label="Select Country"
                          className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#245DFF] pr-9 transition-all cursor-pointer"
                        >
                          <option value="India">India</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        City
                      </label>
                      <div className="relative">
                        <select
                          value={selectedCity}
                          onChange={(e) => {
                            setSelectedCity(e.target.value);
                            setSearchQuery(e.target.value);
                          }}
                          aria-label="Select City"
                          className="w-full appearance-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#245DFF] pr-9 transition-all cursor-pointer"
                        >
                          <option value="">Select city</option>
                          {AVAILABLE_CITIES.map((c) => (
                            <option key={c.name} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#245DFF] hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl shadow-[0_8px_20px_rgba(36,93,255,0.25)] transition-all duration-200 text-base cursor-pointer"
                  >
                    Check Availability
                  </button>
                </form>

                {/* Status Message if checked */}
                {statusMessage && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs sm:text-sm font-medium text-blue-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#245DFF] shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Popular Cities Pills */}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#245DFF]" />
                    <span>Popular Cities:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => handleCityPillClick(city)}
                        className={`text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-150 cursor-pointer ${
                          selectedCity === city || searchQuery === city
                            ? "bg-[#245DFF] text-white shadow-sm"
                            : "bg-sky-50 text-[#245DFF] hover:bg-sky-100"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
