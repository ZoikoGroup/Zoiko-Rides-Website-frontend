"use client";

interface StepItem {
  number: number;
  title: string;
  description: string;
  isAccent?: boolean;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "Join",
    description:
      "Add people who take part in your travel program. Give the least access they need.",
  },
  {
    number: 2,
    title: "Active",
    description:
      "Travelers book within policy. Delegates act only within their scope.",
  },
  {
    number: 3,
    title: "Access changes",
    description:
      "Review what’s really needed before widening anyone’s access.",
  },
  {
    number: 4,
    title: "Leave",
    description:
      "Remove access through the governed workflow. Past trip records stay.",
    isAccent: true,
  },
  {
    number: 5,
    title: "Fix problems",
    description:
      "Can’t see someone or book for them? Start with scope and policy.",
  },
];

export default function JoiningToLeavingSection() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            From joining to leaving
          </h2>
          <p className="mt-3 font-['Inter'] text-base font-normal leading-7 text-[#475569] sm:text-lg">
            Access should change as people’s roles change, and end when they leave.
          </p>
        </div>

        {/* 5 Stepper Cards Grid */}
        <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex min-h-[220px] flex-col justify-start rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              {/* Step Number Badge */}
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl font-['Space_Grotesk'] text-base font-semibold ${
                  step.isAccent
                    ? "bg-orange-50 text-[#EA580C]"
                    : "bg-slate-100 text-[#2563EB]"
                }`}
              >
                {step.number}
              </div>

              {/* Title */}
              <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold leading-tight text-[#0B1528]">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 font-['Inter'] text-sm font-normal leading-6 text-[#475569]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
