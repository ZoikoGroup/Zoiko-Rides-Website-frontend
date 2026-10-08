"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronDown, Check, X } from "lucide-react";

export interface GuideResource {
  id: string;
  title: string;
  type: "Guide" | "Explainer" | "Checklist" | "Product route" | "Support route";
  status: "Current" | "Sign-in required";
  stage: "Booking" | "Upcoming" | "In progress" | "Change or recovery";
  description: string;
  audience: string;
  actionText: string;
  isPrimaryAction?: boolean;
  href: string;
}

const allGuideResources: GuideResource[] = [
  {
    id: "1",
    title: "Booking a ride for an employee",
    type: "Guide",
    status: "Current",
    stage: "Booking",
    description: "Book on someone’s behalf, step by step.",
    audience: "For: Admin, Delegate",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "2",
    title: "Who can book for whom",
    type: "Explainer",
    status: "Current",
    stage: "Booking",
    description: "How roles and delegation affect booking.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Read guide",
    href: "/business-people-delegates",
  },
  {
    id: "3",
    title: "Before you book: checklist",
    type: "Checklist",
    status: "Current",
    stage: "Booking",
    description: "Pickup, timing, passengers and approvals.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "4",
    title: "Book a business ride",
    type: "Product route",
    status: "Sign-in required",
    stage: "Booking",
    description: "Open booking in your Business account.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Open Business",
    isPrimaryAction: true,
    href: "/create-business-account",
  },
  {
    id: "5",
    title: "Checking an upcoming ride",
    type: "Guide",
    status: "Current",
    stage: "Upcoming",
    description: "Where to see traveler, pickup and time.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "6",
    title: "Changing a ride before pickup",
    type: "Guide",
    status: "Current",
    stage: "Upcoming",
    description: "What you can change, and when.",
    audience: "For: Admin, Delegate",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "7",
    title: "Following a live ride",
    type: "Guide",
    status: "Current",
    stage: "In progress",
    description: "Using Trips & live journeys.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "8",
    title: "Trips & live journeys",
    type: "Product route",
    status: "Sign-in required",
    stage: "In progress",
    description: "Open your trips.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Open Business",
    isPrimaryAction: true,
    href: "/create-business-account",
  },
  {
    id: "9",
    title: "Cancelling a business ride",
    type: "Guide",
    status: "Current",
    stage: "Change or recovery",
    description: "How cancellation works under your policy.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Read guide",
    href: "/policies-approvals",
  },
  {
    id: "10",
    title: "When no ride arrives",
    type: "Support route",
    status: "Current",
    stage: "Change or recovery",
    description: "Remedies and replacement rides.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Get support",
    href: "/business-support",
  },
  {
    id: "11",
    title: "How rebooking works",
    type: "Explainer",
    status: "Current",
    stage: "Change or recovery",
    description: "Replacement bookings and record keeping.",
    audience: "For: Admin, Delegate",
    actionText: "Read guide",
    href: "/policies-approvals",
  },
  {
    id: "12",
    title: "Ride issue support",
    type: "Support route",
    status: "Current",
    stage: "Change or recovery",
    description: "Contact Business support.",
    audience: "For: Admin, Delegate, Traveler",
    actionText: "Get support",
    href: "/business-support",
  },
];

interface BrowseGuidesRoutesSectionProps {
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
}

export default function BrowseGuidesRoutesSection({
  searchQuery,
  onSearchQueryChange,
}: BrowseGuidesRoutesSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const [internalQuery, setInternalQuery] = useState("");
  const query = searchQuery !== undefined ? searchQuery : internalQuery;
  const setQuery = (newVal: string) => {
    if (onSearchQueryChange) {
      onSearchQueryChange(newVal);
    } else {
      setInternalQuery(newVal);
    }
  };

  const [audienceFilter, setAudienceFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("All stages");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [sortOrder, setSortOrder] = useState<"Recommended" | "Title A-Z">(
    "Recommended"
  );
  const [includeOlder, setIncludeOlder] = useState(false);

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
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredResources = useMemo(() => {
    return allGuideResources
      .filter((res) => {
        // Audience filter
        if (audienceFilter !== "All") {
          if (!res.audience.toLowerCase().includes(audienceFilter.toLowerCase())) {
            return false;
          }
        }

        // Stage filter
        if (stageFilter !== "All stages" && res.stage !== stageFilter) {
          return false;
        }

        // Type filter
        if (typeFilter !== "All types" && res.type !== typeFilter) {
          return false;
        }

        // Query filter
        if (query.trim()) {
          const q = query.toLowerCase().trim();
          const matchesTitle = res.title.toLowerCase().includes(q);
          const matchesDesc = res.description.toLowerCase().includes(q);
          const matchesType = res.type.toLowerCase().includes(q);
          const matchesAudience = res.audience.toLowerCase().includes(q);
          if (!matchesTitle && !matchesDesc && !matchesType && !matchesAudience) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOrder === "Title A-Z") {
          return a.title.localeCompare(b.title);
        }
        return 0; // Default Recommended order preserved
      });
  }, [query, audienceFilter, stageFilter, typeFilter, sortOrder]);

  const clearFilters = () => {
    setQuery("");
    setAudienceFilter("All");
    setStageFilter("All stages");
    setTypeFilter("All types");
    setSortOrder("Recommended");
  };

  return (
    <section
      id="browse-guides"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-[#F8FAFC] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Title */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Browse guides and routes
        </h2>

        {/* Filter Controls Row */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Search Input */}
            <div className="flex h-12 items-center gap-2.5 rounded-xl border border-gray-300 bg-white px-3.5 shadow-sm sm:col-span-2 lg:col-span-1">
              <Search className="h-4 w-4 shrink-0 text-gray-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Book & manage travel"
                className="w-full bg-transparent font-['Inter'] text-sm text-[#0B1528] outline-none placeholder:text-gray-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Audience Dropdown */}
            <div className="flex flex-col gap-1">
              <span className="font-['Inter'] text-xs font-semibold text-[#0B1528]">
                Audience
              </span>
              <div className="relative">
                <select
                  value={audienceFilter}
                  onChange={(e) => setAudienceFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-2.5 pl-3.5 pr-8 font-['Inter'] text-sm font-medium text-[#0B1528] shadow-sm outline-none transition-colors focus:border-[#2563EB]"
                >
                  <option value="All">All</option>
                  <option value="Admin">Admin</option>
                  <option value="Delegate">Delegate</option>
                  <option value="Traveler">Traveler</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
              </div>
            </div>

            {/* Journey Stage Dropdown */}
            <div className="flex flex-col gap-1">
              <span className="font-['Inter'] text-xs font-semibold text-[#0B1528]">
                Journey stage
              </span>
              <div className="relative">
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-2.5 pl-3.5 pr-8 font-['Inter'] text-sm font-medium text-[#0B1528] shadow-sm outline-none transition-colors focus:border-[#2563EB]"
                >
                  <option value="All stages">All stages</option>
                  <option value="Booking">Booking</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="In progress">In progress</option>
                  <option value="Change or recovery">Change or recovery</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
              </div>
            </div>

            {/* Type Dropdown */}
            <div className="flex flex-col gap-1">
              <span className="font-['Inter'] text-xs font-semibold text-[#0B1528]">
                Type
              </span>
              <div className="relative">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-2.5 pl-3.5 pr-8 font-['Inter'] text-sm font-medium text-[#0B1528] shadow-sm outline-none transition-colors focus:border-[#2563EB]"
                >
                  <option value="All types">All types</option>
                  <option value="Guide">Guide</option>
                  <option value="Explainer">Explainer</option>
                  <option value="Checklist">Checklist</option>
                  <option value="Product route">Product route</option>
                  <option value="Support route">Support route</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex flex-col gap-1">
              <span className="font-['Inter'] text-xs font-semibold text-[#0B1528]">
                Sort
              </span>
              <div className="relative">
                <select
                  value={sortOrder}
                  onChange={(e) =>
                    setSortOrder(e.target.value as "Recommended" | "Title A-Z")
                  }
                  className="w-full appearance-none rounded-xl border border-gray-300 bg-white py-2.5 pl-3.5 pr-8 font-['Inter'] text-sm font-medium text-[#0B1528] shadow-sm outline-none transition-colors focus:border-[#2563EB]"
                >
                  <option value="Recommended">Recommended</option>
                  <option value="Title A-Z">Title A-Z</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
              </div>
            </div>
          </div>

          {/* Older versions checkbox */}
          <label className="flex cursor-pointer items-center gap-2.5 pt-2">
            <input
              type="checkbox"
              checked={includeOlder}
              onChange={(e) => setIncludeOlder(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span className="font-['Inter'] text-sm font-medium text-[#0B1528]">
              Include older versions (stale or superseded)
            </span>
          </label>
        </div>

        {/* Live Count */}
        <div className="mt-8 flex items-center justify-between border-b border-gray-200 pb-3">
          <span className="font-['Inter'] text-sm font-normal text-[#334155]">
            {filteredResources.length}{" "}
            {filteredResources.length === 1 ? "resource" : "resources"}
          </span>

          {(query ||
            audienceFilter !== "All" ||
            stageFilter !== "All stages" ||
            typeFilter !== "All types") && (
            <button
              type="button"
              onClick={clearFilters}
              className="font-['Inter'] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 12 Resources 3-Column Grid */}
        {filteredResources.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528] group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>

                  {/* Badges */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-[#334155]">
                      {item.type}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-['Inter'] text-xs font-semibold ${
                        item.status === "Current"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-[#334155]">
                      {item.stage}
                    </span>
                  </div>

                  <p className="mt-3.5 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                    {item.description}
                  </p>

                  <p className="mt-2 font-['Inter'] text-xs font-normal text-gray-500">
                    {item.audience}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={item.href}
                    className={`inline-flex min-h-10 items-center justify-center rounded-full px-6 py-2.5 font-['Inter'] text-sm font-semibold transition-all duration-200 ${
                      item.isPrimaryAction
                        ? "bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8] hover:shadow"
                        : "border border-gray-300 bg-white text-[#0B1528] hover:border-gray-400 hover:bg-gray-50"
                    }`}
                  >
                    {item.actionText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
              No resources found matching your filters
            </p>
            <p className="mt-2 font-['Inter'] text-sm text-gray-500">
              Try adjusting your search terms or clearing your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-[#2563EB] px-6 py-2.5 font-['Inter'] text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
