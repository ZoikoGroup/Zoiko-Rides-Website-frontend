"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Car,
  MapPin,
  Cpu,
  Plane,
  HeartHandshake,
  Sparkles,
  AlertTriangle,
  Info,
  CheckCircle2,
  ChevronDown,
  Code2,
  Accessibility,
  X,
} from "lucide-react";

const TOPICS = [
  {
    id: "fleet",
    icon: Car,
    title: "Fleet partnership",
    desc: "Bring your fleet to Zoiko Rides",
  },
  {
    id: "expansion",
    icon: MapPin,
    title: "New market or expansion",
    desc: "Operate in a new city or region",
  },
  {
    id: "tech",
    icon: Code2,
    title: "Technology or integration",
    desc: "Dispatch, API or connector topics",
  },
  {
    id: "airport",
    icon: Plane,
    title: "Airport or scheduled capacity",
    desc: "Airport and scheduled services",
  },
  {
    id: "accessibility",
    icon: Accessibility,
    title: "Accessibility or specialist transport",
    desc: "Accessible and specialist services",
  },
  {
    id: "strategic",
    icon: Sparkles,
    title: "Strategic or other",
    desc: "Anything else worth discussing",
  },
];

const CATEGORIES = [
  "Standard passenger",
  "XL / multi-passenger",
  "Premium / chauffeur",
  "Wheelchair accessible",
  "Taxi",
  "Airport / scheduled",
  "Other specialist",
];

const ORG_TYPES = [
  "Fleet operator",
  "Transport partner",
  "Technology provider",
  "Airport / transit authority",
  "Other",
];

const COUNTRIES = [
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Other European Market",
  "Other Global Market",
];

const FLEET_SIZES = [
  "1 - 10 vehicles",
  "11 - 50 vehicles",
  "51 - 200 vehicles",
  "201 - 500 vehicles",
  "500+ vehicles",
];

export default function ContactRequestFormSection() {
  const [topic, setTopic] = useState<string>("");
  const [orgName, setOrgName] = useState<string>("");
  const [orgType, setOrgType] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [fleetSize, setFleetSize] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [responseChannel, setResponseChannel] = useState<string>("Email");
  const [message, setMessage] = useState<string>("");
  const [accurateConfirmed, setAccurateConfirmed] = useState<boolean>(false);
  const [privacyConfirmed, setPrivacyConfirmed] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceId, setReferenceId] = useState<string>("");

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accurateConfirmed || !privacyConfirmed) return;
    const ref = `ZK-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(ref);
    setIsSubmitted(true);
  };

  const selectedTopicObj = TOPICS.find((t) => t.id === topic);

  return (
    <section
      id="start-contact-request"
      className="w-full scroll-mt-20 bg-[#F8FAFC] px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Start your contact request
        </h2>

        {/* 2-Column Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_320px]">
          {/* Left Column: Form / Confirmation */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-10">
            {isSubmitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-['Space_Grotesk'] text-3xl font-bold text-[#0B1528]">
                  Enquiry submitted successfully
                </h3>
                <p className="mt-2 font-['Inter'] text-sm text-[#475569] sm:text-base">
                  Your reference ID is{" "}
                  <span className="font-mono font-bold text-[#2563EB]">
                    {referenceId}
                  </span>
                  .
                </p>
                <div className="mt-6 max-w-lg rounded-2xl bg-slate-50 p-6 text-left font-['Inter'] text-sm leading-relaxed text-[#334155]">
                  <p>
                    We’ve routed your details to the relevant regional
                    partnerships desk. Our team will review your enquiry and
                    contact you via{" "}
                    <span className="font-semibold text-[#0B1528]">
                      {responseChannel}
                    </span>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 rounded-full bg-[#2563EB] px-8 py-3 font-['Inter'] text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col">
                {/* Step 1: Topic */}
                <div className="border-b border-gray-100 pb-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      1
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      What would you like to discuss?
                    </h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {TOPICS.map((t) => {
                      const Icon = t.icon;
                      const isSelected = topic === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTopic(t.id)}
                          className={`flex flex-col items-start rounded-2xl p-5 text-left transition-all ${
                            isSelected
                              ? "border-2 border-[#2563EB] bg-blue-50/40 shadow-xs ring-1 ring-[#2563EB]"
                              : "border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${
                              isSelected ? "text-[#2563EB]" : "text-[#2563EB]"
                            }`}
                          />
                          <span className="mt-3 font-['Inter'] text-sm font-bold text-[#0B1528]">
                            {t.title}
                          </span>
                          <span className="mt-1 font-['Inter'] text-xs text-[#64748B]">
                            {t.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Organization */}
                <div className="border-b border-gray-100 py-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      2
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Your organization
                    </h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Legal or trading name *
                      </label>
                      <input
                        type="text"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="e.g. Metro Fleets Ltd"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Organization type *
                      </label>
                      <div className="relative mt-2">
                        <select
                          required
                          value={orgType}
                          onChange={(e) => setOrgType(e.target.value)}
                          className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        >
                          <option value="">Select a type</option>
                          {ORG_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                          Website
                        </label>
                        <span className="font-['Inter'] text-xs text-gray-400">
                          Optional
                        </span>
                      </div>
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourfleet.com"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Where you operate */}
                <div className="border-b border-gray-100 py-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      3
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Where you operate
                    </h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Country or territory *
                      </label>
                      <div className="relative mt-2">
                        <select
                          required
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        >
                          <option value="">Select a country</option>
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Primary city or region *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Greater London, West Midlands"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 4: Fleet and services (Optional) */}
                <div className="border-b border-gray-100 py-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      4
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Fleet and services{" "}
                      <span className="font-['Inter'] text-xs font-normal text-gray-400">
                        (Optional)
                      </span>
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-col gap-6">
                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Approximate fleet size
                      </label>
                      <div className="relative mt-2">
                        <select
                          value={fleetSize}
                          onChange={(e) => setFleetSize(e.target.value)}
                          className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 pr-10 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        >
                          <option value="">Select a range</option>
                          {FLEET_SIZES.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-gray-400" />
                      </div>
                      <span className="mt-1.5 block font-['Inter'] text-xs text-gray-400">
                        For context only. It isn’t a threshold.
                      </span>
                    </div>

                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Vehicle and service categories
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {CATEGORIES.map((cat) => {
                          const active = selectedCategories.includes(cat);
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => toggleCategory(cat)}
                              className={`rounded-full px-4 py-2 font-['Inter'] text-xs font-medium transition ${
                                active
                                  ? "bg-[#2563EB] text-white shadow-xs"
                                  : "border border-gray-200 bg-white text-[#334155] hover:border-gray-300"
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 5: Your details */}
                <div className="border-b border-gray-100 py-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      5
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Your details
                    </h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Work email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@metrofleets.com"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                        Role or title *
                      </label>
                      <input
                        type="text"
                        required
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Managing Director / Fleet Lead"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                          Phone
                        </label>
                        <span className="font-['Inter'] text-xs text-gray-400">
                          Optional
                        </span>
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 20 7946 0991"
                        className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="font-['Inter'] text-sm font-semibold text-[#0B1528]">
                      Preferred response channel
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {["Email", "Phone", "No preference"].map((channel) => (
                        <button
                          key={channel}
                          type="button"
                          onClick={() => setResponseChannel(channel)}
                          className={`rounded-full px-5 py-2 font-['Inter'] text-xs font-medium transition ${
                            responseChannel === channel
                              ? "bg-[#0B1528] text-white shadow-xs"
                              : "border border-gray-200 bg-white text-[#334155] hover:border-gray-300"
                          }`}
                        >
                          {channel}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 6: Anything else? (Optional) */}
                <div className="border-b border-gray-100 py-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      6
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Anything else?{" "}
                      <span className="font-['Inter'] text-xs font-normal text-gray-400">
                        (Optional)
                      </span>
                    </h3>
                  </div>

                  <div className="mt-6">
                    {/* Security Warning Notice */}
                    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <p className="font-['Inter'] text-xs leading-5">
                        Do not include passwords, API keys, payment details or
                        unnecessary personal information.
                      </p>
                    </div>

                    <div className="mt-4">
                      <textarea
                        rows={4}
                        maxLength={1500}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your proposal or specific questions..."
                        className="w-full rounded-xl border border-gray-200 p-4 font-['Inter'] text-sm text-[#0B1528] outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                      <div className="mt-1 text-right font-['Inter'] text-xs text-gray-400">
                        {message.length} / 1,500
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 7: Confirm and send */}
                <div className="pt-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1528] font-['Space_Grotesk'] text-sm font-semibold text-white">
                      7
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                      Confirm and send
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-col gap-3.5">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={accurateConfirmed}
                        onChange={(e) => setAccurateConfirmed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="font-['Inter'] text-sm text-[#334155]">
                        The information I’ve provided is accurate to the best of my
                        knowledge.
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={privacyConfirmed}
                        onChange={(e) => setPrivacyConfirmed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span className="font-['Inter'] text-sm text-[#334155]">
                        I’ve read the{" "}
                        <Link
                          href="/privacy"
                          className="text-[#2563EB] underline hover:text-blue-700"
                        >
                          privacy notice
                        </Link>{" "}
                        and understand my details are used to route and respond
                        to this enquiry.
                      </span>
                    </label>
                  </div>

                  {/* Informational Callout */}
                  <div className="mt-6 flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-[#334155]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <p className="font-['Inter'] text-xs leading-5 sm:text-sm">
                      Sending creates one enquiry for review. It doesn’t approve
                      anything or create an application.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-8">
                    <button
                      type="submit"
                      disabled={!accurateConfirmed || !privacyConfirmed}
                      className={`inline-flex min-h-12 items-center justify-center rounded-full px-8 py-3.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 ${
                        accurateConfirmed && privacyConfirmed
                          ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
                          : "cursor-not-allowed bg-gray-300"
                      }`}
                    >
                      Send enquiry
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Live Sticky Sidebar Summary */}
          <div className="sticky top-24 flex flex-col gap-4">
            {/* Enquiry Summary Card */}
            <div className="rounded-2xl bg-[#0B1528] p-6 text-white shadow-md">
              <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-blue-300">
                Your enquiry so far
              </span>

              <div className="mt-4 flex flex-col gap-3">
                <div>
                  <span className="font-['Inter'] text-xs text-gray-400">
                    Topic
                  </span>
                  <p className="font-['Inter'] text-sm font-medium text-white">
                    {selectedTopicObj ? selectedTopicObj.title : "Not chosen yet"}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-2.5">
                  <span className="font-['Inter'] text-xs text-gray-400">
                    Organization
                  </span>
                  <p className="font-['Inter'] text-sm font-medium text-white">
                    {orgName || "Not entered yet"}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-2.5">
                  <span className="font-['Inter'] text-xs text-gray-400">
                    Market
                  </span>
                  <p className="font-['Inter'] text-sm font-medium text-white">
                    {country ? (city ? `${city}, ${country}` : country) : "Not chosen yet"}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-2.5">
                  <span className="font-['Inter'] text-xs text-gray-400">
                    Reply by
                  </span>
                  <p className="font-['Inter'] text-sm font-medium text-white">
                    {responseChannel}
                  </p>
                </div>
              </div>
            </div>

            {/* We Won't Ask For Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
              <h4 className="font-['Space_Grotesk'] text-base font-semibold text-[#0B1528]">
                We won’t ask for
              </h4>
              <ul className="mt-3 flex flex-col gap-2.5 font-['Inter'] text-xs leading-5 text-[#475569]">
                <li className="flex items-center gap-2">
                  <X className="h-3.5 w-3.5 rounded-full text-orange-500" />
                  <span>Identity documents or licences</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="h-3.5 w-3.5 rounded-full text-orange-500" />
                  <span>Insurance certificates</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="h-3.5 w-3.5 rounded-full text-orange-500" />
                  <span>Payment details or passwords</span>
                </li>
                <li className="flex items-center gap-2">
                  <X className="h-3.5 w-3.5 rounded-full text-orange-500" />
                  <span>API keys or secrets</span>
                </li>
                <li className="flex items-center gap-2">
                  <X  className="h-3.5 w-3.5 rounded-full text-orange-500" />
                  <span>Rider or driver personal data</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
