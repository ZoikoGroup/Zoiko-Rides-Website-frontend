import Image from "next/image";
import Link from "next/link";

interface Role {
  title: string;
  location: string;
  workMode: string;
  employmentType: string;
  team: string;
}

const roles: Role[] = [
  {
    title: "Senior Backend Engineer - Realtime Systems",
    location: "San Francisco, CA",
    workMode: "Hybrid",
    employmentType: "Full-time",
    team: "Realtime & Dispatch",
  },
  {
    title: "Product Manager - Marketplace",
    location: "San Francisco, CA",
    workMode: "On-site",
    employmentType: "Full-time",
    team: "Marketplace Core",
  },
  {
    title: "Safety & Operations Manager",
    location: "San Francisco, CA",
    workMode: "On-site",
    employmentType: "Full-time",
    team: "Safety & Operations",
  },
];

export default function OpenRolesSection() {
  return (
    <section
      id="open-roles"
      className="w-full bg-[#f3f4f6] px-6 py-16 lg:bg-[#fbfcff] lg:px-[100px] lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8 lg:gap-12">
        <div className="flex w-full flex-col items-start gap-2 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
            Open roles
          </h2>
          <p className="text-[15.2px] leading-[24.32px] text-[#6b7280]">
            Showing <span className="font-bold">{roles.length}</span> roles
          </p>
        </div>

        <div className="flex w-full flex-col items-start gap-6">
          {roles.map((role) => (
            <div
              key={role.title}
              className="flex w-full flex-col items-start gap-8 rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex flex-1 flex-col items-start gap-4">
                <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#1f2937]">
                  {role.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[14.4px] text-[#6b7280]">
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/images/company-careers/emoji-pin.webp"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                    {role.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/images/company-careers/emoji-house.webp"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                    {role.workMode}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/images/company-careers/emoji-briefcase.webp"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                    {role.employmentType}
                  </span>
                  <span className="font-medium text-[#2563eb]">
                    {role.team}
                  </span>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#2563eb] px-8 py-4 text-center font-['Space_Grotesk'] text-[15.2px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] lg:w-auto lg:shrink-0"
              >
                View role
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
