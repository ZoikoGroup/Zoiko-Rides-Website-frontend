import Link from "next/link";
import { KeyRound, Settings, Smartphone } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    title: "Can't sign in",
    description: (
      <>
        Reset your password or recover access to your
        <br />
        account.
      </>
    ),
    Icon: KeyRound,
    href: "/rider-support",
  },
  {
    title: "Account settings",
    description: (
      <>
        Update your profile, contact details and
        <br />
        preferences.
      </>
    ),
    Icon: Settings,
    href: "/rider-support",
  },
  {
    title: "App isn't working",
    description: (
      <>
        Troubleshoot crashes, loading issues and
        <br />
        outdated versions.
      </>
    ),
    Icon: Smartphone,
    href: "/rider-support",
  },
];

export function AccountHelp() {
  return (
    <section
      id="account-help"
      className="w-full bg-white px-6 py-16 sm:px-12 lg:px-36"
    >
      <ScrollReveal className="mx-auto mb-8 flex max-w-[640px] flex-col gap-5 pt-[3px]">
        <p className="text-xs font-bold uppercase leading-4 tracking-wide text-zinc-500 font-['Inter']">
          ACCOUNT
        </p>
        <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
          Having trouble with your account or app ?
        </h2>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const { Icon } = card;
          return (
            <ScrollReveal
              key={card.title}
              delay={0.05 * index}
              className="flex min-h-56 flex-col rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-7 transition-shadow hover:shadow-md"
            >
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-indigo-50">
                <Icon className="size-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                {card.title}
              </h3>
              <div className="mt-1 text-sm leading-5 text-zinc-600 font-['Inter']">
                {card.description}
              </div>
              <Link
                href={card.href}
                className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-blue-600 font-['Inter'] hover:text-blue-700"
              >
                <span>Read more</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="shrink-0"
                >
                  <path
                    d="m5 3.5 3.5 3.5L5 10.5"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
