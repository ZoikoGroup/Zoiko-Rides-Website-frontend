import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, PillButton, RoundedImage, SectionTitle } from "@/components/shared/SectionUI";

const steps = [
  "Confirm your market",
  "Create your account or sign in",
  "Complete your driver profile",
  "Verify your identity",
  "Add your vehicle or fleet assignment",
  "Get your readiness outcome",
];

export default function DriveGetStarted() {
  return (
    <section className="w-full bg-[#f4f4f2] py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="order-2 lg:order-1">
          <RoundedImage
            src="/images/drive/get-started.webp"
            alt="Driver setting up their account on a phone"
            className="h-72 sm:h-96 lg:h-[441px]"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>Get started</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle className="max-w-[460px]">
              From application to your first ride
            </SectionTitle>
            <p className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
              A single governed path — we&apos;ll only ask for what&apos;s
              actually required at each step.
            </p>
          </div>

          <ol className="flex w-full flex-col gap-2.5 pt-2">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-3 rounded-[10px] border border-[#e8e4dc] bg-white px-3.5 py-2.5 transition-all duration-300 hover:translate-x-1 hover:border-[#9db2ff]"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-xl bg-[#eef0f5] font-['Space_Grotesk'] text-xs font-bold text-[#2457ff]">
                  {index + 1}
                </span>
                <span className="font-['Inter'] text-sm font-medium leading-5 text-[#0f1a2e]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <p className="font-['Inter'] text-xs leading-5 text-[#6b6f78]">
            If something needs attention, we&apos;ll tell you exactly what — and
            how to appeal a restriction if one applies.
          </p>

          <PillButton href="/start-driving">Start driving</PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
