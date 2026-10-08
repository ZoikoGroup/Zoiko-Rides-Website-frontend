import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    title: "Can't sign in",
    description: (
      <>
        Reset your password or recover access to your
        {" "}<br className="hidden xl:inline" />
        account.
      </>
    ),
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="8" width="12" height="9" rx="2" stroke="#2457FF" strokeWidth="1.5"/>
        <path d="M7 8V5.5C7 3.84315 8.34315 2.5 10 2.5C11.6569 2.5 13 3.84315 13 5.5V8" stroke="#2457FF" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="10" cy="12.5" r="1" fill="#2457FF"/>
      </svg>
    ),
    href: "/rider-support",
  },
  {
    title: "Account settings",
    description: (
      <>
        Update your profile, contact details and
        {" "}<br className="hidden xl:inline" />
        preferences.
      </>
    ),
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z" stroke="#2457FF" strokeWidth="1.5"/>
        <path d="M16.166 12.5A1.42 1.42 0 0 0 16.444 14.033L16.511 14.111A1.478 1.478 0 0 1 14.422 16.2L14.344 16.133A1.42 1.42 0 0 0 12.811 15.856A1.42 1.42 0 0 0 11.667 17.056V17.5A1.478 1.478 0 0 1 8.711 17.5V17.189A1.42 1.42 0 0 0 7.5 15.867A1.42 1.42 0 0 0 5.967 16.144L5.889 16.211A1.478 1.478 0 0 1 3.8 14.122L3.867 14.044A1.42 1.42 0 0 0 4.144 12.511A1.42 1.42 0 0 0 2.944 11.367H2.5A1.478 1.478 0 0 1 2.5 8.411H2.811A1.42 1.42 0 0 0 4.133 7.2A1.42 1.42 0 0 0 3.856 5.667L3.789 5.589A1.478 1.478 0 0 1 5.878 3.5L5.956 3.567A1.42 1.42 0 0 0 7.489 3.844A1.42 1.42 0 0 0 8.633 2.644V2.222A1.478 1.478 0 0 1 11.589 2.222V2.533A1.42 1.42 0 0 0 12.8 3.856A1.42 1.42 0 0 0 14.333 3.578L14.411 3.511A1.478 1.478 0 0 1 16.5 5.6L16.433 5.678A1.42 1.42 0 0 0 16.156 7.211A1.42 1.42 0 0 0 17.356 8.356H17.778A1.478 1.478 0 0 1 17.778 11.311H17.467A1.42 1.42 0 0 0 16.166 12.5Z" stroke="#2457FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    href: "/rider-support",
  },
  {
    title: "App isn't working",
    description: (
      <>
        Troubleshoot crashes, loading issues and
        {" "}<br className="hidden xl:inline" />
        outdated versions.
      </>
    ),
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5.5" y="2" width="9" height="16" rx="2" stroke="#2457FF" strokeWidth="1.5"/>
        <path d="M9 15H11" stroke="#2457FF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    href: "/rider-support",
  },
];

export function AccountHelp() {
  return (
    <section
      id="account-help"
      className="w-full bg-white px-6 py-[72px] sm:px-12 lg:px-16 xl:px-36 scroll-mt-20"
    >
      <div className="mx-auto flex w-full max-w-[890px] flex-col gap-8">
        <ScrollReveal className="flex flex-col gap-[13px]">
          <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
            ACCOUNT
          </p>
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
            Having trouble with your account or app ?
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              delay={0.05 * index}
              className="flex min-h-[224px] flex-col justify-between rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-7 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="mb-5 flex size-9 items-center justify-center rounded-[10px] bg-[#EEF4FF]">
                  {card.iconSvg}
                </div>
                <h3 className="text-base font-bold text-zinc-900 font-['Space_Grotesk']">
                  {card.title}
                </h3>
                <div className="mt-1 text-sm leading-5 text-zinc-600 font-['Inter']">
                  {card.description}
                </div>
              </div>
              <Link
                href={card.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 font-['Inter'] hover:text-blue-700"
              >
                <span>Read more</span>
                <span aria-hidden="true">→</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccountHelp;