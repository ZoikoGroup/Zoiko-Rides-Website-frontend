"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronDown, X } from "lucide-react";

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  type: "Guide" | "Reference" | "Checklist" | "Sign-in action";
  status: "Current";
  requiresSignIn?: boolean;
  audience: string;
  category: "Account" | "Admin access" | "Travelers" | "Defaults" | "Readiness";
  actionText: string;
  href?: string;
}

const allResources: ResourceItem[] = [
  {
    id: "1",
    title: "Setting up your Business account",
    description: "Understand what’s needed and the order to do it in.",
    type: "Guide",
    status: "Current",
    audience: "Business admin",
    category: "Account",
    actionText: "Read guide",
    href: "/create-business-account",
  },
  {
    id: "2",
    title: "What a Business account includes",
    description: "Know the parts of a Business account before you start.",
    type: "Reference",
    status: "Current",
    audience: "Business admin",
    category: "Account",
    actionText: "Read reference",
    href: "/business-overview",
  },
  {
    id: "3",
    title: "Open your Business account",
    description: "Go to your account to start setup.",
    type: "Sign-in action",
    status: "Current",
    requiresSignIn: true,
    audience: "Business admin",
    category: "Account",
    actionText: "Sign in",
    href: "/create-business-account",
  },
  {
    id: "4",
    title: "Admin responsibilities explained",
    description: "Know what admins can manage and why it matters.",
    type: "Guide",
    status: "Current",
    audience: "Business admin",
    category: "Admin access",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "5",
    title: "Choosing your admins",
    description: "Decide who should manage travel settings and access.",
    type: "Checklist",
    status: "Current",
    audience: "Business admin",
    category: "Admin access",
    actionText: "View checklist",
    href: "/business-employee-travel",
  },
  {
    id: "6",
    title: "Before you invite travelers",
    description: "What to prepare and how roles work.",
    type: "Checklist",
    status: "Current",
    audience: "Business admin, travel manager",
    category: "Travelers",
    actionText: "View checklist",
    href: "/business-employee-travel",
  },
  {
    id: "7",
    title: "How traveler invitations work",
    description: "Understand the invitation steps and what travelers see.",
    type: "Guide",
    status: "Current",
    audience: "Business admin",
    category: "Travelers",
    actionText: "Read guide",
    href: "/business-employee-travel",
  },
  {
    id: "8",
    title: "Invite travelers",
    description: "Add the first people to your Business account.",
    type: "Sign-in action",
    status: "Current",
    requiresSignIn: true,
    audience: "Business admin",
    category: "Travelers",
    actionText: "Sign in",
    href: "/create-business-account",
  },
  {
    id: "9",
    title: "Choosing your travel defaults",
    description: "The settings that shape every booking.",
    type: "Guide",
    status: "Current",
    audience: "Business admin, travel manager",
    category: "Defaults",
    actionText: "Read guide",
    href: "/business-solutions",
  },
  {
    id: "10",
    title: "Who, where, when and at whose cost",
    description: "How default rules control bookings.",
    type: "Reference",
    status: "Current",
    audience: "Travel manager",
    category: "Defaults",
    actionText: "Read reference",
    href: "/business-pricing",
  },
  {
    id: "11",
    title: "Before your first managed ride",
    description: "What to review in billing, policies, delegates and safety.",
    type: "Checklist",
    status: "Current",
    audience: "Business admin",
    category: "Readiness",
    actionText: "View checklist",
    href: "/rider-safety",
  },
  {
    id: "12",
    title: "What to set up after the basics",
    description: "Next steps once your account is running.",
    type: "Guide",
    status: "Current",
    audience: "Business admin",
    category: "Readiness",
    actionText: "Read guide",
    href: "/business-resources",
  },
];

const categoryPills = [
  "All",
  "Account",
  "Admin access",
  "Travelers",
  "Defaults",
  "Readiness",
] as const;

interface FindResourceSectionProps {
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
}

export default function FindResourceSection({
  searchQuery,
  onSearchQueryChange,
}: FindResourceSectionProps = {}) {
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

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [scope, setScope] = useState<"get-started" | "all-resources">("get-started");
  const [accessFilter, setAccessFilter] = useState<"any" | "public" | "sign-in">("any");
  const [accessOpen, setAccessOpen] = useState(false);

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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredResources = useMemo(() => {
    return allResources.filter((item) => {
      // Category filter
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }

      // Access filter
      if (accessFilter === "public" && item.requiresSignIn) {
        return false;
      }
      if (accessFilter === "sign-in" && !item.requiresSignIn) {
        return false;
      }

      // Search query
      if (query.trim()) {
        const q = query.toLowerCase().trim();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesAudience = item.audience.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesAudience && !matchesCategory) {
          return false;
        }
      }

      return true;
    });
  }, [query, selectedCategory, accessFilter]);

  const handleClearFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setAccessFilter("any");
  };

  return (
    <section
      id="find-resource"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Section Heading */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Find a resource
        </h2>

        {/* Controls Bar: Search Input + Scope Toggle + Access Dropdown */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search Input */}
          <div className="relative flex min-h-14 flex-1 items-center gap-3 rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 transition-all focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-100">
            <Search className="h-5 w-5 shrink-0 text-gray-400" strokeWidth={1.8} />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or topic"
              className="min-w-0 flex-1 bg-transparent font-['Inter'] text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 sm:text-base"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="shrink-0 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Scope Segmented Control */}
          <div className="flex shrink-0 items-center rounded-xl bg-[#F5F5F4] p-1">
            <button
              type="button"
              onClick={() => setScope("get-started")}
              className={`min-h-11 rounded-lg px-4 py-2.5 font-['Inter'] text-sm font-semibold transition-all ${
                scope === "get-started"
                  ? "bg-white text-[#0B1528] shadow-sm"
                  : "text-[#475569] hover:text-[#0B1528]"
              }`}
            >
              Get started
            </button>

            <Link
              href="/business-resources"
              className={`min-h-11 rounded-lg px-4 py-2.5 font-['Inter'] text-sm font-semibold transition-all ${
                scope === "all-resources"
                  ? "bg-white text-[#0B1528] shadow-sm"
                  : "text-[#475569] hover:text-[#0B1528]"
              }`}
            >
              All Business Resources
            </Link>
          </div>

          {/* Access Filter Dropdown */}
          <div className="relative min-w-48 shrink-0">
            <button
              type="button"
              onClick={() => setAccessOpen(!accessOpen)}
              className="flex min-h-14 w-full items-center justify-between rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 font-['Inter'] text-sm font-medium text-[#0B1528] transition-all hover:border-gray-400 sm:text-base"
            >
              <span>
                {accessFilter === "any"
                  ? "Any access"
                  : accessFilter === "public"
                  ? "Public"
                  : "Sign-in required"}
              </span>
              <ChevronDown className="h-4 w-4 text-[#0B1528]" strokeWidth={2} />
            </button>

            {accessOpen && (
              <div className="absolute right-0 z-20 mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-white p-1.5 shadow-lg">
                {[
                  { key: "any", label: "Any access" },
                  { key: "public", label: "Public" },
                  { key: "sign-in", label: "Sign-in required" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setAccessFilter(opt.key as any);
                      setAccessOpen(false);
                    }}
                    className={`flex w-full items-center rounded-lg px-3 py-2 text-left font-['Inter'] text-sm transition-colors ${
                      accessFilter === opt.key
                        ? "bg-[#EFF6FF] font-semibold text-[#2563EB]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {categoryPills.map((pill) => {
            const active = selectedCategory === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setSelectedCategory(pill)}
                className={`min-h-10 rounded-full px-4 py-2 font-['Inter'] text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#0B1528] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#0B1528] hover:border-gray-400 hover:bg-gray-50"
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>

        {/* Results Count Line */}
        <div className="mt-8">
          <p className="font-['Inter'] text-sm font-normal text-[#64748B]">
            {filteredResources.length}{" "}
            {filteredResources.length === 1 ? "resource" : "resources"} in{" "}
            {scope === "get-started" ? "Get started" : "all Business Resources"}
            {selectedCategory !== "All" && ` · ${selectedCategory}`}
          </p>
        </div>

        {/* Resource List / Empty State */}
        {filteredResources.length > 0 ? (
          <div className="mt-3 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
            {filteredResources.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col gap-4 py-5 transition-colors hover:bg-slate-50/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                {/* Content */}
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-[#475569]">
                      {item.type}
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-[#0284C7]">
                      {item.status}
                    </span>
                    {item.requiresSignIn && (
                      <span className="rounded-full bg-[#F3E8FF] px-2.5 py-0.5 font-['Inter'] text-xs font-semibold text-[#7E22CE]">
                        Sign-in required
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                    {item.description}
                  </p>

                  {/* Meta Audience */}
                  <p className="font-['Inter'] text-xs font-normal text-[#64748B]">
                    For: {item.audience}
                  </p>
                </div>

                {/* Action CTA */}
                <div className="shrink-0">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-6 py-2.5 font-['Inter'] text-sm font-semibold text-[#0B1528] transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50 hover:shadow-sm"
                    >
                      {item.actionText}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#2563EB] px-6 py-2.5 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-sm"
                    >
                      {item.actionText}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="mt-4 rounded-[20px] border border-[#E5E7EB] bg-white p-8 text-center sm:p-12">
            <h3 className="font-['Space_Grotesk'] text-xl font-semibold leading-8 text-[#0B1528] sm:text-2xl">
              No current resources match
            </h3>

            <p className="mt-2 font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
              Try clearing your filters, or look in a related task.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleClearFilters}
                className="min-h-12 rounded-full bg-[#2563EB] px-6 py-3 font-['Inter'] text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8]"
              >
                Clear filters
              </button>

              <a
                href="#related-tasks"
                className="min-h-12 rounded-full border border-[#D1D5DB] bg-white px-6 py-3 font-['Inter'] text-sm font-semibold text-[#0B1528] transition-all hover:bg-gray-50"
              >
                Related tasks
              </a>

              <Link
                href="/business-support"
                className="min-h-12 rounded-full border border-[#D1D5DB] bg-white px-6 py-3 font-['Inter'] text-sm font-semibold text-[#0B1528] transition-all hover:bg-gray-50"
              >
                Contact support
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
