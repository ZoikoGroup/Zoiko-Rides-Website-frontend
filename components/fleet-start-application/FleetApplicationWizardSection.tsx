"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ExternalLink,
  Download,
  AlertTriangle,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FormData {
  // Step 1
  legalName: string;
  tradingName: string;
  orgType: string;
  country: string;
  website: string;
  yearEstablished: string;
  description: string;

  // Step 2
  mainCity: string;
  additionalAreas: string[];
  servicesRun: string[];

  // Step 3
  partnershipPath: string;
  fleetSize: string;
  activeDrivers: string;
  dispatchMethod: string;
  startPreference: string;
  vehicleManagement: string[];
  operatingHours: string[];

  // Step 4
  registrationCurrent: string;
  licencesHeld: string;
  commercialInsurance: string;
  driverChecks: string;
  vehicleChecks: string;
  servicesAble: string[];
  wheelchairCapability: string;

  // Step 5
  connectionModel: string;
  platform: string;
  systemCapabilities: string[];
  technicalContact: string;
  signedWebhooks: string;
  testEnvironment: string;
  integrationNotes: string;

  // Step 6
  contactFirstName: string;
  contactLastName: string;
  contactRole: string;
  contactEmail: string;
  contactPhone: string;
  contactPreferred: string;
  consentAuthorized: boolean;
  consentPrivacy: boolean;
  consentMarketing: boolean;
}

const INITIAL_FORM_DATA: FormData = {
  // Step 1
  legalName: "",
  tradingName: "",
  orgType: "",
  country: "United States",
  website: "",
  yearEstablished: "",
  description: "",

  // Step 2
  mainCity: "San Francisco Bay Area",
  additionalAreas: [],
  servicesRun: [],

  // Step 3
  partnershipPath: "",
  fleetSize: "",
  activeDrivers: "",
  dispatchMethod: "",
  startPreference: "",
  vehicleManagement: [],
  operatingHours: [],

  // Step 4
  registrationCurrent: "",
  licencesHeld: "",
  commercialInsurance: "",
  driverChecks: "",
  vehicleChecks: "",
  servicesAble: [],
  wheelchairCapability: "",

  // Step 5
  connectionModel: "",
  platform: "",
  systemCapabilities: [],
  technicalContact: "",
  signedWebhooks: "",
  testEnvironment: "",
  integrationNotes: "",

  // Step 6
  contactFirstName: "",
  contactLastName: "",
  contactRole: "",
  contactEmail: "",
  contactPhone: "",
  contactPreferred: "Email",
  consentAuthorized: false,
  consentPrivacy: false,
  consentMarketing: false,
};

const STEP_DEFINITIONS = [
  { id: 1, title: "Organization", subtitle: "Tell us who you are. Use your registered business details." },
  { id: 2, title: "Market & footprint", subtitle: "Where you operate and the kinds of trips you run." },
  { id: 3, title: "Operations & scale", subtitle: "Ranges are fine. Exact driver and vehicle details come later." },
  { id: 4, title: "Compliance & capabilities", subtitle: "Tell us where you stand today. You won’t upload anything here." },
  { id: 5, title: "Technology", subtitle: "How you’d like to connect. Not sure is a fine answer." },
  { id: 6, title: "Contact & consent", subtitle: "Who we should contact about this application." },
  { id: 7, title: "Review & submit", subtitle: "Review your answers before submitting. You can edit any section." },
];

const SIDEBAR_CONTENT: Record<number, { title: string; desc: string }> = {
  1: {
    title: "Why we ask",
    desc: "Your registered details let us match your application to the right market rules. We don’t ask for tax IDs or ownership documents at this stage.",
  },
  2: {
    title: "Why we ask",
    desc: "Requirements differ by city and region. Only areas currently open for applications are listed.",
  },
  3: {
    title: "Ranges are fine",
    desc: "Approximate numbers help us understand your scale. We collect exact driver and vehicle details later, after qualification.",
  },
  4: {
    title: "Self-declared answers",
    desc: "Tell us where you stand today. You won’t upload anything here. If evidence is needed, we’ll ask during onboarding.",
  },
  5: {
    title: "Technology is one part",
    desc: "Your answer helps us suggest a connection model. The final integration path is agreed during onboarding. Never share credentials in this form.",
  },
  6: {
    title: "Your contact details",
    desc: "We use these only to contact you about this application. Marketing updates are separate and off unless you choose them.",
  },
  7: {
    title: "Review your answers",
    desc: "Take a moment to verify your answers before sending. You will be able to download a summary copy after submitting.",
  },
};

export function FleetApplicationWizardSection() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceId] = useState<string>("ZR-FP-7K4M2Q");
  const [copied, setCopied] = useState<boolean>(false);

  const scrollToWizard = () => {
    const el = document.getElementById("application-form-wizard");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
      scrollToWizard();
    } else if (currentStep === 7) {
      setIsSubmitted(true);
      scrollToWizard();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      scrollToWizard();
    }
  };

  const handleStepClick = (stepId: number) => {
    setIsSubmitted(false);
    setCurrentStep(stepId);
    scrollToWizard();
  };

  const handleCopyReference = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleArrayItem = (key: keyof FormData, item: string) => {
    setFormData((prev) => {
      const arr = (prev[key] as string[]) || [];
      const updated = arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
      return { ...prev, [key]: updated };
    });
  };

  return (
    <section id="application-form-wizard" className="bg-[#F4F6F8] py-16 sm:py-20 border-b border-zinc-200">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-semibold font-['Space_Grotesk'] text-[#0B1527] leading-10">
              Tell us about your operation
            </h2>
          </div>
        </ScrollReveal>

        {/* ================= 3-COLUMN FIGMA LAYOUT ================= */}
        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* 1. LEFT SIDEBAR STEPPER (w-56) */}
          <div className="w-full lg:w-56 shrink-0">
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-2 sm:p-3 shadow-xs space-y-1">
              {STEP_DEFINITIONS.map((step) => {
                const isCompleted = isSubmitted || currentStep > step.id;
                const isActive = !isSubmitted && currentStep === step.id;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(step.id)}
                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-white shadow-xs border border-zinc-200"
                        : "hover:bg-zinc-50 border border-transparent"
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold font-['Space_Grotesk'] transition-all ${
                        isActive
                          ? "bg-[#2457FF] text-white shadow-xs"
                          : isCompleted
                          ? "bg-[#0B1527] text-white"
                          : "border border-zinc-300 bg-white text-zinc-400"
                      }`}
                    >
                      {isSubmitted
                        ? step.id === 7
                          ? <Check className="h-4 w-4 stroke-[3]" />
                          : step.id
                        : isCompleted
                        ? <Check className="h-4 w-4 stroke-[3]" />
                        : step.id}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold truncate leading-tight font-['Inter'] ${
                          isActive
                            ? "text-[#0B1527]"
                            : isCompleted
                            ? "text-zinc-800"
                            : "text-zinc-500"
                        }`}
                      >
                        {step.title}
                      </p>
                      <p
                        className={`text-[11px] font-normal mt-0.5 font-['Inter'] ${
                          isActive
                            ? "text-[#2457FF] font-medium"
                            : isCompleted
                            ? "text-zinc-500"
                            : "text-zinc-400"
                        }`}
                      >
                        {isCompleted ? "Completed" : isActive ? "In progress" : "Not started"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. CENTER FORM CONTAINER (flex-1) */}
          <div className="flex-1 w-full min-w-0">
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-7 sm:p-9 shadow-sm">
              {/* Step Top Bar: Progress and Market Pill */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-6">
                <div>
                  <div className="text-xs font-semibold text-[#2457FF] font-['Inter']">
                    {isSubmitted ? "Submitted" : currentStep <= 6 ? `Step ${currentStep} of 6` : "Review & submit"}
                  </div>
                  {/* Progress Bar */}
                  <div className="mt-2 h-1.5 w-48 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className="h-full bg-[#2457FF] rounded-full transition-all duration-300"
                      style={{
                        width: isSubmitted
                          ? "100%"
                          : `${
                              currentStep === 1
                                ? 12
                                : currentStep === 2
                                ? 28
                                : currentStep === 3
                                ? 45
                                : currentStep === 4
                                ? 62
                                : currentStep === 5
                                ? 80
                                : currentStep === 6
                                ? 92
                                : 100
                            }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-cyan-800 font-['Inter']">
                  <span className="h-2 w-2 rounded-sm bg-cyan-500" />
                  <span>San Francisco Bay Area · Applications open</span>
                </div>
              </div>

              {isSubmitted ? (
                /* ================= APPLICATION RECEIVED SCREEN (Matches Exact Figma Design) ================= */
                <div className="py-8 sm:py-10 text-center">
                  {/* Green Check Icon */}
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EDFDF5] text-[#12B76A] mb-5">
                    <Check className="h-7 w-7 stroke-[2.5]" />
                  </div>

                  {/* Heading */}
                  <h3 className="text-2xl sm:text-3xl font-semibold font-['Space_Grotesk'] text-[#0B1527]">
                    Application received
                  </h3>

                  {/* Subtitle */}
                  <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-500 font-['Inter'] leading-relaxed">
                    This is not partnership approval or activation. Your application will move through the qualification process. Requirements and timing depend on your market and how complete your application is.
                  </p>

                  {/* Reference Box */}
                  <div className="mx-auto mt-8 max-w-md rounded-2xl bg-[#F8FAFC] border border-zinc-200/80 p-5 font-['Inter'] text-left">
                    <p className="text-xs text-zinc-500 font-medium mb-2">
                      Your application reference
                    </p>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-[#0B1527]">
                        {referenceId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyReference}
                        className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1527] shadow-xs hover:bg-zinc-50 transition cursor-pointer"
                      >
                        {copied ? "Copied!" : "Copy reference"}
                      </button>
                    </div>
                  </div>

                  {/* Helper Text */}
                  <p className="mt-3 text-xs text-zinc-400 font-['Inter']">
                    Save this reference. You’ll need it if you contact us about your application.
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-['Inter']">
                    <a
                      href="#what-happens-to-your-application"
                      className="rounded-full bg-[#2457FF] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 transition cursor-pointer"
                    >
                      See what happens next
                    </a>
                    <Link
                      href="/fleet-enquiries"
                      className="rounded-full border border-zinc-300 bg-white px-7 py-3 text-sm font-semibold text-[#0B1527] hover:bg-zinc-50 transition shadow-xs"
                    >
                      Contact Partnerships
                    </Link>
                  </div>
                </div>
              ) : (
                /* ================= ACTIVE FORM STEPS 1 TO 7 ================= */
                <>
                  {/* Step Title Header */}
                  <div className="mt-6 mb-8">
                    <h3 className="text-2xl font-semibold font-['Space_Grotesk'] text-[#0B1527] leading-9">
                      {STEP_DEFINITIONS[currentStep - 1].title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-zinc-500 leading-normal font-['Inter']">
                      {STEP_DEFINITIONS[currentStep - 1].subtitle}
                    </p>
                  </div>

                  {/* ================= STEP 1: ORGANIZATION ================= */}
                  {currentStep === 1 && (
                    <div className="space-y-6 font-['Inter']">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Legal organization name
                        </label>
                        <input
                          type="text"
                          value={formData.legalName}
                          onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                          placeholder="e.g., Bayline Fleet Services LLC"
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Trading or operating name
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <input
                          type="text"
                          value={formData.tradingName}
                          onChange={(e) => setFormData({ ...formData, tradingName: e.target.value })}
                          placeholder="e.g., Bayline Rides"
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Organization type
                        </label>
                        <select
                          value={formData.orgType}
                          onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select an organization type</option>
                          <option value="Fleet operator">Fleet operator</option>
                          <option value="Private hire / Livery company">Private hire / Livery company</option>
                          <option value="Taxi operator / Dispatch company">Taxi operator / Dispatch company</option>
                          <option value="Transport partner">Transport partner</option>
                          <option value="Corporate shuttle provider">Corporate shuttle provider</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Business registration country
                        </label>
                        <select
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Canada">Canada</option>
                          <option value="Australia">Australia</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">Website</label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <input
                          type="url"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          placeholder="https://bayline.co"
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">Year established</label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <select
                          value={formData.yearEstablished}
                          onChange={(e) => setFormData({ ...formData, yearEstablished: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select a year</option>
                          <option value="2025">2025</option>
                          <option value="2024">2024</option>
                          <option value="2023">2023</option>
                          <option value="2022">2022</option>
                          <option value="2021">2021</option>
                          <option value="2020">2020</option>
                          <option value="2019">2019</option>
                          <option value="2018">2018</option>
                          <option value="2017">2017</option>
                          <option value="2016">2016</option>
                          <option value="2015">2015</option>
                          <option value="2014">2014</option>
                          <option value="Earlier than 2014">Earlier than 2014</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Briefly describe your organization
                          </label>
                          <span className="text-xs text-zinc-400 font-mono">
                            {formData.description.length} / 500
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 mb-2 leading-relaxed">
                          What you do, who you serve and how long you’ve operated. 20 to 500 characters. Don’t include document numbers.
                        </p>
                        <textarea
                          rows={3}
                          maxLength={500}
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="We run 40 vehicles across the Bay Area, focused on airport transfers and corporate travel."
                          className="w-full rounded-xl border border-zinc-300 bg-white p-3.5 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        />
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 2: MARKET & FOOTPRINT ================= */}
                  {currentStep === 2 && (
                    <div className="space-y-6 font-['Inter']">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Country
                        </label>
                        <input
                          type="text"
                          disabled
                          value="United States"
                          className="w-full h-12 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-700"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Main city or operating area
                          </label>
                          <span className="text-xs text-zinc-400">Only open areas listed</span>
                        </div>
                        <input
                          type="text"
                          disabled
                          value="San Francisco Bay Area"
                          className="w-full h-12 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-700"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Additional operating areas
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          {["East Bay", "South Bay", "Peninsula", "North Bay"].map((area) => {
                            const selected = formData.additionalAreas.includes(area);
                            return (
                              <button
                                key={area}
                                type="button"
                                onClick={() => toggleArrayItem("additionalAreas", area)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {area}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Services you run today
                          </label>
                          <p className="text-xs text-zinc-500 mt-0.5">Choose all that apply.</p>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          {[
                            "Urban on-demand",
                            "Scheduled",
                            "Airport",
                            "Corporate",
                            "Accessibility or specialist",
                            "Other",
                          ].map((srv) => {
                            const selected = formData.servicesRun.includes(srv);
                            return (
                              <button
                                key={srv}
                                type="button"
                                onClick={() => toggleArrayItem("servicesRun", srv)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {srv}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-4 text-xs text-blue-900 leading-relaxed">
                        Applications are currently open in <strong>San Francisco Bay Area</strong>. We’ll check this again when you submit.
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 3: OPERATIONS & SCALE ================= */}
                  {currentStep === 3 && (
                    <div className="space-y-6 font-['Inter']">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                          Which path fits you best?
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            { title: "Fleet operator", desc: "You run vehicles and drivers." },
                            { title: "Transport partner", desc: "You run regulated transport services." },
                            { title: "Technical integration", desc: "You provide dispatch or fleet software." },
                            { title: "Not sure", desc: "We’ll help you work it out." },
                          ].map((path) => (
                            <button
                              key={path.title}
                              type="button"
                              onClick={() => setFormData({ ...formData, partnershipPath: path.title })}
                              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                                formData.partnershipPath === path.title
                                  ? "border-[#2457FF] bg-blue-50/50 shadow-xs ring-1 ring-[#2457FF]"
                                  : "border-zinc-200 bg-white hover:border-zinc-300"
                              }`}
                            >
                              <p className="text-base font-bold text-[#0B1527]">{path.title}</p>
                              <p className="text-xs text-zinc-500 mt-1 leading-snug">{path.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Current fleet size
                        </label>
                        <select
                          value={formData.fleetSize}
                          onChange={(e) => setFormData({ ...formData, fleetSize: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select fleet size</option>
                          <option value="1–5">1–5</option>
                          <option value="6–15">6–15</option>
                          <option value="16–25">16–25</option>
                          <option value="26–50">26–50</option>
                          <option value="51–100">51–100</option>
                          <option value="100+">100+</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Active drivers
                        </label>
                        <select
                          value={formData.activeDrivers}
                          onChange={(e) => setFormData({ ...formData, activeDrivers: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select active drivers</option>
                          <option value="1–5">1–5</option>
                          <option value="6–15">6–15</option>
                          <option value="16–25">16–25</option>
                          <option value="26–50">26–50</option>
                          <option value="51–100">51–100</option>
                          <option value="100+">100+</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          How you dispatch today
                        </label>
                        <select
                          value={formData.dispatchMethod}
                          onChange={(e) => setFormData({ ...formData, dispatchMethod: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select dispatch method</option>
                          <option value="Third-party dispatch platform">Third-party dispatch platform</option>
                          <option value="In-house proprietary software">In-house proprietary software</option>
                          <option value="Manual / radio / phone dispatch">Manual / radio / phone dispatch</option>
                          <option value="Spreadsheet / scheduling tools">Spreadsheet / scheduling tools</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            How you’d like to start
                          </label>
                          <span className="text-xs text-zinc-400">Optional · For context only</span>
                        </div>
                        <select
                          value={formData.startPreference}
                          onChange={(e) => setFormData({ ...formData, startPreference: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select preference</option>
                          <option value="Pilot">Pilot</option>
                          <option value="Phased rollout">Phased rollout</option>
                          <option value="Full fleet transition">Full fleet transition</option>
                        </select>
                        <p className="text-xs text-zinc-500 mt-1">For context only. It isn’t a commitment.</p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            How your vehicles are managed
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["Owned", "Leased", "Managed for owners", "Partner-provided", "Mixed", "Not applicable"].map((vm) => {
                            const selected = formData.vehicleManagement.includes(vm);
                            return (
                              <button
                                key={vm}
                                type="button"
                                onClick={() => toggleArrayItem("vehicleManagement", vm)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {vm}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            When you operate
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["24/7", "Scheduled only", "Peak periods", "Contract routes", "Airport-focused", "Specialist transport"].map((hrs) => {
                            const selected = formData.operatingHours.includes(hrs);
                            return (
                              <button
                                key={hrs}
                                type="button"
                                onClick={() => toggleArrayItem("operatingHours", hrs)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {hrs}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 4: COMPLIANCE & CAPABILITIES ================= */}
                  {currentStep === 4 && (
                    <div className="space-y-6 font-['Inter']">
                      <div className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                        Self-declared
                      </div>

                      {[
                        {
                          key: "registrationCurrent" as keyof FormData,
                          label: "Is your business registration current?",
                          options: ["Yes", "No", "In progress", "Not sure"],
                        },
                        {
                          key: "licencesHeld" as keyof FormData,
                          label: "Do you hold the operating licences your area requires?",
                          options: ["Yes", "No", "In progress", "Not sure", "Varies by area"],
                        },
                        {
                          key: "commercialInsurance" as keyof FormData,
                          label: "Can you provide evidence of commercial insurance?",
                          options: ["Yes", "No", "In progress", "Not sure"],
                        },
                        {
                          key: "driverChecks" as keyof FormData,
                          label: "Are your drivers subject to required eligibility checks?",
                          options: ["Yes", "No", "In progress", "Not sure", "Not applicable"],
                        },
                        {
                          key: "vehicleChecks" as keyof FormData,
                          label: "Are your vehicles subject to registration and inspection checks?",
                          options: ["Yes", "No", "In progress", "Not sure", "Not applicable"],
                        },
                      ].map((q) => (
                        <div key={q.label} className="border-b border-zinc-100 pb-5">
                          <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                            {q.label}
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {q.options.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setFormData({ ...formData, [q.key]: opt })}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  formData[q.key] === opt
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Services you’re able to provide
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "Scheduled transport",
                            "Airport transport",
                            "Wheelchair accessible",
                            "Specialist or assisted",
                            "Corporate travel",
                            "Other regulated service",
                          ].map((srv) => {
                            const selected = formData.servicesAble.includes(srv);
                            return (
                              <button
                                key={srv}
                                type="button"
                                onClick={() => toggleArrayItem("servicesAble", srv)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {srv}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                          Can you show your wheelchair-accessible capability when asked?
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {["Yes", "In progress", "Not sure"].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, wheelchairCapability: opt })}
                              className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                formData.wheelchairCapability === opt
                                  ? "bg-[#0B1527] text-white shadow-xs"
                                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 5: TECHNOLOGY & INTEGRATION ================= */}
                  {currentStep === 5 && (
                    <div className="space-y-6 font-['Inter']">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                          Preferred connection model
                        </label>
                        <div className="space-y-2.5">
                          {[
                            { title: "API Federated", desc: "Connect your own systems directly." },
                            { title: "Connector Federated", desc: "Join through your dispatch vendor." },
                            { title: "Zoiko Managed", desc: "Run your fleet in Zoiko’s tools." },
                            { title: "Hybrid", desc: "A mix of the above." },
                            { title: "Not sure", desc: "We’ll work it out with you." },
                          ].map((m) => (
                            <button
                              key={m.title}
                              type="button"
                              onClick={() => setFormData({ ...formData, connectionModel: m.title })}
                              className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                                formData.connectionModel === m.title
                                  ? "border-[#2457FF] bg-blue-50/50 shadow-xs ring-1 ring-[#2457FF]"
                                  : "border-zinc-200 bg-white hover:border-zinc-300"
                              }`}
                            >
                              <div>
                                <p className="text-base font-bold text-[#0B1527]">{m.title}</p>
                                <p className="text-xs text-zinc-500 mt-0.5">{m.desc}</p>
                              </div>
                              <div
                                className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                                  formData.connectionModel === m.title
                                    ? "border-[#2457FF] bg-[#2457FF]"
                                    : "border-zinc-300 bg-white"
                                }`}
                              >
                                {formData.connectionModel === m.title && (
                                  <span className="h-2 w-2 rounded-full bg-white" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                          Dispatch or fleet platform
                        </label>
                        <select
                          value={formData.platform}
                          onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                          className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        >
                          <option value="">Select platform</option>
                          <option value="A supported third-party platform">A supported third-party platform</option>
                          <option value="Samsara / Fleetio">Samsara / Fleetio</option>
                          <option value="Autocab / iCabbi">Autocab / iCabbi</option>
                          <option value="TaxiCaller / Ghost">TaxiCaller / Ghost</option>
                          <option value="Proprietary API">Proprietary API</option>
                          <option value="Manual / None">Manual / None</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            What your systems can do
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["Production REST API", "Webhooks", "Streaming or events", "None or not sure"].map((cap) => {
                            const selected = formData.systemCapabilities.includes(cap);
                            return (
                              <button
                                key={cap}
                                type="button"
                                onClick={() => toggleArrayItem("systemCapabilities", cap)}
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {cap}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                          Do you have a technical contact for integration?
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {["Yes", "No", "Later"].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, technicalContact: opt })}
                              className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                formData.technicalContact === opt
                                  ? "bg-[#0B1527] text-white shadow-xs"
                                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Can you verify signed webhooks?
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["Yes", "No", "Not sure"].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, signedWebhooks: opt })}
                              className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                formData.signedWebhooks === opt
                                  ? "bg-[#0B1527] text-white shadow-xs"
                                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-semibold text-[#0B1527]">
                            Interested in a test environment?
                          </label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["Yes", "No", "Not sure"].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, testEnvironment: opt })}
                              className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                                formData.testEnvironment === opt
                                  ? "bg-[#0B1527] text-white shadow-xs"
                                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-sm font-semibold text-[#0B1527]">Integration notes</label>
                          <span className="text-xs text-zinc-400">Optional</span>
                        </div>
                        <textarea
                          rows={3}
                          value={formData.integrationNotes}
                          onChange={(e) => setFormData({ ...formData, integrationNotes: e.target.value })}
                          placeholder="Any dispatch system versions, API protocols, or architecture comments..."
                          className="w-full rounded-xl border border-zinc-300 bg-white p-3.5 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                        />
                        <div className="mt-2 flex items-center gap-2 rounded-lg bg-amber-50/80 border border-amber-200/60 p-2.5 text-xs text-amber-900">
                          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                          <span>Don’t enter API keys, passwords, certificates, access tokens, private URLs or customer data.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 6: CONTACT & CONSENT ================= */}
                  {currentStep === 6 && (
                    <div className="space-y-6 font-['Inter']">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                            First name
                          </label>
                          <input
                            type="text"
                            value={formData.contactFirstName}
                            onChange={(e) => setFormData({ ...formData, contactFirstName: e.target.value })}
                            placeholder="Maya"
                            className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                            Last name
                          </label>
                          <input
                            type="text"
                            value={formData.contactLastName}
                            onChange={(e) => setFormData({ ...formData, contactLastName: e.target.value })}
                            placeholder="Chen"
                            className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                            Work email
                          </label>
                          <input
                            type="email"
                            value={formData.contactEmail}
                            onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                            placeholder="maya@bayline.co"
                            className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-sm font-semibold text-[#0B1527]">
                              Phone
                            </label>
                            <span className="text-xs text-zinc-400">Optional</span>
                          </div>
                          <div className="flex gap-2">
                            <div className="relative w-24 shrink-0">
                              <select
                                aria-label="Country calling code"
                                className="w-full h-12 appearance-none rounded-xl border border-zinc-300 bg-white pl-4 pr-8 text-sm font-medium text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF] cursor-pointer"
                                defaultValue="+1"
                              >
                                <option value="+1">+1</option>
                                <option value="+44">+44</option>
                                <option value="+1-ca">+1</option>
                                <option value="+61">+61</option>
                              </select>
                              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 stroke-[2]" />
                            </div>
                            <input
                              type="tel"
                              value={formData.contactPhone}
                              onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                              placeholder="415 555 0142"
                              className="flex-1 h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] placeholder:text-zinc-400 focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#0B1527] mb-1.5">
                            Job title or role
                          </label>
                          <input
                            type="text"
                            value={formData.contactRole}
                            onChange={(e) => setFormData({ ...formData, contactRole: e.target.value })}
                            placeholder="Operations Director"
                            className="w-full h-12 rounded-xl border border-zinc-300 bg-white px-4 text-sm text-[#0B1527] focus:border-[#2457FF] focus:outline-none focus:ring-1 focus:ring-[#2457FF]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#0B1527] mb-2">
                            Preferred contact method
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {["Email", "Phone"].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setFormData({ ...formData, contactPreferred: opt })}
                                className={`rounded-full px-5 py-2 text-sm font-medium transition-all cursor-pointer ${
                                  formData.contactPreferred === opt
                                    ? "bg-[#0B1527] text-white shadow-xs"
                                    : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Consents */}
                      <div className="mt-8 space-y-4 border-t border-zinc-100 pt-6">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.consentAuthorized}
                            onChange={(e) => setFormData({ ...formData, consentAuthorized: e.target.checked })}
                            className="mt-1 h-4 w-4 rounded border-zinc-300 text-[#2457FF] focus:ring-[#2457FF]"
                          />
                          <span className="text-sm text-[#0B1527] leading-relaxed">
                            I’m authorized to submit this application on behalf of my organization.
                          </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.consentPrivacy}
                            onChange={(e) => setFormData({ ...formData, consentPrivacy: e.target.checked })}
                            className="mt-1 h-4 w-4 rounded border-zinc-300 text-[#2457FF] focus:ring-[#2457FF]"
                          />
                          <span className="text-sm text-[#0B1527] leading-relaxed">
                            I’ve read the{" "}
                            <Link href="/privacy" className="text-[#2457FF] underline hover:text-blue-700">
                              Zoiko Rides privacy notice
                            </Link>{" "}
                            and understand how my information will be used for this application.
                          </span>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.consentMarketing}
                            onChange={(e) => setFormData({ ...formData, consentMarketing: e.target.checked })}
                            className="mt-1 h-4 w-4 rounded border-zinc-300 text-[#2457FF] focus:ring-[#2457FF]"
                          />
                          <span className="text-sm text-[#0B1527] leading-relaxed">
                            Send me occasional partner news and updates.{" "}
                            <span className="text-xs text-zinc-400 font-medium">Optional</span> This is separate from messages about your application.
                          </span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* ================= STEP 7: REVIEW & SUBMIT ================= */}
                  {currentStep === 7 && (
                    <div className="space-y-6 font-['Inter']">
                      <p className="text-sm text-zinc-600">
                        Please review your application summary. You can jump directly to any step to make updates before submitting.
                      </p>

                      {/* Review Section 1 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Organization</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(1)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Legal Name:</span> <span className="font-medium text-zinc-900">{formData.legalName || "—"}</span></div>
                          <div><span className="text-zinc-500">Trading Name:</span> <span className="font-medium text-zinc-900">{formData.tradingName || "—"}</span></div>
                          <div><span className="text-zinc-500">Type:</span> <span className="font-medium text-zinc-900">{formData.orgType || "—"}</span></div>
                          <div><span className="text-zinc-500">Country:</span> <span className="font-medium text-zinc-900">{formData.country || "—"}</span></div>
                          <div><span className="text-zinc-500">Website:</span> <span className="font-medium text-zinc-900">{formData.website || "—"}</span></div>
                          <div><span className="text-zinc-500">Year:</span> <span className="font-medium text-zinc-900">{formData.yearEstablished || "—"}</span></div>
                        </div>
                      </div>

                      {/* Review Section 2 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Market & Footprint</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Primary Market:</span> <span className="font-medium text-zinc-900">{formData.mainCity}</span></div>
                          <div><span className="text-zinc-500">Additional Areas:</span> <span className="font-medium text-zinc-900">{formData.additionalAreas.join(", ") || "None"}</span></div>
                          <div className="sm:col-span-2"><span className="text-zinc-500">Services:</span> <span className="font-medium text-zinc-900">{formData.servicesRun.join(", ") || "None"}</span></div>
                        </div>
                      </div>

                      {/* Review Section 3 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Operations & Scale</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(3)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Path:</span> <span className="font-medium text-zinc-900">{formData.partnershipPath || "—"}</span></div>
                          <div><span className="text-zinc-500">Fleet Size:</span> <span className="font-medium text-zinc-900">{formData.fleetSize || "—"}</span></div>
                          <div><span className="text-zinc-500">Active Drivers:</span> <span className="font-medium text-zinc-900">{formData.activeDrivers || "—"}</span></div>
                          <div><span className="text-zinc-500">Dispatch:</span> <span className="font-medium text-zinc-900">{formData.dispatchMethod || "—"}</span></div>
                        </div>
                      </div>

                      {/* Review Section 4 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Compliance & Capabilities</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(4)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Registration Current:</span> <span className="font-medium text-zinc-900">{formData.registrationCurrent || "—"}</span></div>
                          <div><span className="text-zinc-500">Operating Licences:</span> <span className="font-medium text-zinc-900">{formData.licencesHeld || "—"}</span></div>
                          <div><span className="text-zinc-500">Commercial Insurance:</span> <span className="font-medium text-zinc-900">{formData.commercialInsurance || "—"}</span></div>
                          <div><span className="text-zinc-500">Driver Eligibility:</span> <span className="font-medium text-zinc-900">{formData.driverChecks || "—"}</span></div>
                        </div>
                      </div>

                      {/* Review Section 5 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Technology & Integration</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(5)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Connection Model:</span> <span className="font-medium text-zinc-900">{formData.connectionModel || "—"}</span></div>
                          <div><span className="text-zinc-500">Platform:</span> <span className="font-medium text-zinc-900">{formData.platform || "—"}</span></div>
                          <div className="col-span-2"><span className="text-zinc-500">Capabilities:</span> <span className="font-medium text-zinc-900">{formData.systemCapabilities.join(", ") || "None"}</span></div>
                        </div>
                      </div>

                      {/* Review Section 6 */}
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4">
                        <div className="flex items-center justify-between border-b border-zinc-200/60 pb-2 mb-3">
                          <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0B1527]">Primary Contact</span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(6)}
                            className="text-xs font-semibold text-[#2457FF] underline hover:text-blue-700 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div><span className="text-zinc-500">Name:</span> <span className="font-medium text-zinc-900">{formData.contactFirstName} {formData.contactLastName}</span></div>
                          <div><span className="text-zinc-500">Role:</span> <span className="font-medium text-zinc-900">{formData.contactRole}</span></div>
                          <div><span className="text-zinc-500">Work Email:</span> <span className="font-medium text-zinc-900">{formData.contactEmail}</span></div>
                          <div><span className="text-zinc-500">Phone:</span> <span className="font-medium text-zinc-900">{formData.contactPhone}</span></div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-4 text-xs text-blue-900 leading-relaxed">
                        By submitting this form, you declare that all information provided is accurate to the best of your knowledge.
                      </div>
                    </div>
                  )}

                  {/* Form Bottom Navigation Buttons */}
                  <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-6 font-['Inter']">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>
                    ) : (
                      <div />
                    )}

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-full bg-[#2457FF] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 cursor-pointer"
                    >
                      {currentStep === 6 ? "Review application" : currentStep === 7 ? "Submit application" : "Continue"}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 3. RIGHT SIDEBAR HELPER CARD (w-64 - Exact Figma Structure) */}
          <div className="w-full lg:w-64 shrink-0 font-['Inter']">
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm space-y-3">
              {/* Image at Top */}
              <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-zinc-100">
                <Image
                  src="/images/start-application/image.png"
                  alt="Why we ask"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 240px"
                />
              </div>

              {/* Dynamic Heading based on state */}
              <div className="pt-2">
                <h4 className="text-base font-semibold font-['Space_Grotesk'] text-[#0B1527] leading-6">
                  {isSubmitted ? "What now" : (SIDEBAR_CONTENT[currentStep]?.title || "Why we ask")}
                </h4>
                <p className="mt-2 text-sm text-zinc-500 font-normal leading-6">
                  {isSubmitted
                    ? "Keep your reference handy. Exact requirements and timing depend on your market and how complete your application is."
                    : SIDEBAR_CONTENT[currentStep]?.desc}
                </p>
              </div>

              {/* Divider & Need Help */}
              <div className="pt-5 border-t border-zinc-200/80 space-y-1">
                <h5 className="text-sm font-semibold text-[#0B1527]">
                  Need help?
                </h5>
                <p className="text-xs text-zinc-500 leading-4">
                  Questions about fit before you apply?
                </p>
                <div className="pt-2">
                  <Link
                    href="/fleet-enquiries"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2457FF] hover:underline"
                  >
                    <span>Contact Partnerships</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
