"use client";

interface RoleCard {
  letter: string;
  badgeBg: string;
  badgeTextColor: string;
  title: string;
  description: string;
  doesntMean: string;
}

const ROLES: RoleCard[] = [
  {
    letter: "T",
    badgeBg: "bg-[#E0F2FE]",
    badgeTextColor: "text-[#0284C7]",
    title: "Traveler",
    description:
      "A person whose business travel your organization may arrange or govern.",
    doesntMean: "Admin rights of any kind.",
  },
  {
    letter: "D",
    badgeBg: "bg-[#EEF2FF]",
    badgeTextColor: "text-[#2563EB]",
    title: "Delegate",
    description:
      "A person allowed to do specific travel tasks on behalf of another person or group.",
    doesntMean: "Full access to someone’s account.",
  },
  {
    letter: "A",
    badgeBg: "bg-[#0B1528]",
    badgeTextColor: "text-white",
    title: "Administrator or manager",
    description:
      "An authorized person who can manage travel setup within the permissions they’ve been given.",
    doesntMean: "A fixed set of powers. Exact scope is set in the product.",
  },
];

export default function FourKindsOfPeopleSection() {
  return (
    <section className="w-full bg-[#F8FAFC] px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header Grid */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-col md:items-start">
          <div className="max-w-[620px]">
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
              Four kinds of people, four<br className="hidden sm:inline" /> different meanings
            </h2>
          </div>
          <div className="max-w-[420px]">
            <p className="font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
              These are general concepts. The exact role names and permissions in
              your account come from the product itself.
            </p>
          </div>
        </div>

        {/* 3 Role Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROLES.map((role, idx) => (
            <div
              key={idx}
              className="flex min-h-[340px] flex-col justify-between rounded-3xl border border-gray-200 bg-white p-7 shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              {/* Top part: Letter Avatar, Title, Description */}
              <div className="flex flex-col items-start gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl font-['Space_Grotesk'] text-xl font-bold ${role.badgeBg} ${role.badgeTextColor}`}
                >
                  {role.letter}
                </div>
                <h3 className="font-['Space_Grotesk'] text-xl font-semibold leading-tight text-[#0B1528] sm:text-2xl">
                  {role.title}
                </h3>
                <p className="font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                  {role.description}
                </p>
              </div>

              {/* Bottom part: Doesn't Mean banner */}
              <div className="mt-6 border-t border-gray-100 pt-4">
                <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                  Doesn’t mean
                </span>
                <p className="mt-1 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                  {role.doesntMean}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
