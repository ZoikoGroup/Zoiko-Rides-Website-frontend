"use client";

import { User, ShieldCheck, Building2, Lock } from "lucide-react";

const roles = [
  {
    title: "Driver",
    description: "Sees only their own trip and safety context.",
    icon: Lock,
  },
  {
    title: "Safety team",
    description: "Reviews evidence tied to an active case only.",
    icon: Lock,
  },
  {
    title: "Fleet / operations",
    description:
      "Role-scoped visibility — a fleet relationship never implies unrestricted access.",
    icon: Lock,
  },
];

export default function PrivacyRoleScopedAccessSection() {
  return (
    <section className="relative w-full bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <div className="flex max-w-[800px] flex-col items-center gap-3 text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Privacy
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Access is purpose- and role-scoped
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-600">
            Location, identity-verification media, safety incidents and accessibility needs are sensitive personal data — held to minimum retention and purpose-limited access.
          </p>
        </div>

        {/* Dark Container with 3 Roles */}
        <div className="w-full overflow-hidden rounded-2xl border border-slate-800 bg-gray-900 p-2 sm:p-4 shadow-xl">
          <div className="grid grid-cols-1 divide-y divide-zinc-700 md:grid-cols-3 md:divide-x md:divide-y-0">
            {roles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 transition-colors hover:bg-gray-800/60"
                >
                  <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                    <Icon className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-['Space_Grotesk'] text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
