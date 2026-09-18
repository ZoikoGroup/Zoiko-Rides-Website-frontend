import { ScrollReveal } from "@/components/shared/ScrollReveal";

type Stage = {
  label: string;
  state: "done" | "todo";
};

type Panel = {
  title: string;
  badge: string;
  badgeClass: string;
  dotClass: string;
  description: React.ReactNode;
  stages: Stage[];
  cta: string;
  primary: boolean;
};

const panels: Panel[] = [
  {
    title: "Refund",
    badge: "Processing",
    badgeClass: "bg-orange-50",
    dotClass: "bg-yellow-800",
    description: (
      <>
        Once a refund is initiated, it moves through a few stages before it&apos;s returned{" "}
        <br className="hidden sm:inline" />
        to your original payment method.
      </>
    ),
    stages: [
      { label: "Refund initiated", state: "done" },
      { label: "Processing", state: "done" },
      { label: "Returned to your method", state: "todo" },
    ],
    cta: "Track refund",
    primary: false,
  },
  {
    title: "Payment failed",
    badge: "Declined",
    badgeClass: "bg-rose-50",
    dotClass: "bg-red-700",
    description: (
      <>
        Your payment method couldn&apos;t be charged. This is usually resolved by{" "}
        <br className="hidden sm:inline" />
        trying another method or verifying the current one.
      </>
    ),
    stages: [
      { label: "Payment attempted", state: "done" },
      { label: "Declined by provider", state: "done" },
      { label: "Retry with another method", state: "todo" },
    ],
    cta: "Try another payment method",
    primary: true,
  },
];

export function RefundsFailedPayments() {
  return (
    <section
      id="refunds-failed"
      className="w-full bg-white py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-11">
        <ScrollReveal className="flex w-full max-w-[680px] flex-col items-center gap-5 pt-[2.5px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Refunds &amp; failed payments
          </p>
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
            Refunds &amp; failed payments
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
          {panels.map((panel, index) => (
            <ScrollReveal key={panel.title} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-3.5 rounded-[20px] bg-white p-7 outline outline-1 outline-offset-[-1px] outline-stone-200">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold leading-7 text-zinc-900 font-['Space_Grotesk']">
                    {panel.title}
                  </h3>
                  <span
                    className={`flex items-center gap-1.5 rounded-[100px] px-3 py-1.5 ${panel.badgeClass}`}
                  >
                    <span className={`size-1.5 rounded-sm ${panel.dotClass}`} />
                    <span
                      className={`text-xs font-bold leading-5 font-['Inter'] ${
                        panel.title === "Refund"
                          ? "text-yellow-800"
                          : "text-red-700"
                      }`}
                    >
                      {panel.badge}
                    </span>
                  </span>
                </div>

                <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter']">
                  {panel.description}
                </p>

                <div className="flex flex-col gap-2.5 pb-2 pt-1">
                  {panel.stages.map((stage) => (
                    <div key={stage.label} className="flex items-center gap-2.5">
                      <span
                        className={`size-2 rounded-sm ${
                          stage.state === "done"
                            ? "bg-green-800"
                            : "bg-stone-200"
                        }`}
                      />
                      <span
                        className={`text-xs font-semibold leading-5 font-['Inter'] ${
                          stage.state === "done"
                            ? "text-zinc-900"
                            : "font-normal text-gray-500"
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <a
                    href="#faq"
                    className={`inline-flex items-center rounded-[100px] px-6 py-3.5 text-base font-semibold leading-6 font-['Inter'] transition-colors ${
                      panel.primary
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-white text-zinc-900 outline outline-1 outline-offset-[-1px] outline-stone-200 hover:bg-stone-50"
                    }`}
                  >
                    {panel.cta}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}