import Image from "next/image";

interface Step {
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    title: "01. Application",
    description:
      "Submit your application through our recruiting system with your resume and relevant information.",
  },
  {
    title: "02. Screening",
    description:
      "Our team reviews applications and reaches out to qualifying candidates for an initial conversation.",
  },
  {
    title: "03. Interviews",
    description:
      "Meet with team members to explore the role, discuss your experience, and learn about what we're building.",
  },
  {
    title: "04. Offer",
    description:
      "We'll extend an offer to candidates we'd like to join the team with employment details and next steps.",
  },
];

export default function RecruitmentProcessSection() {
  return (
    <section className="w-full px-6 py-16 lg:px-[140px] lg:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex w-full max-w-[576px] flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-2">
            <h2 className="font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
              Recruitment process
            </h2>
            <p className="text-[17px] leading-[27.2px] text-[#6b7280]">
              Here&apos;s what to expect when you apply for a role at Zoiko
              Rides. Details about specific interview stages will be shared
              by our recruiting team.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.title}
                className="flex flex-col items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-[#fbfcff] p-8 text-center"
              >
                <h3 className="font-['Space_Grotesk'] text-[17.6px] font-semibold text-[#1f2937]">
                  {step.title}
                </h3>
                <p className="text-[15.2px] leading-[24.32px] text-[#6b7280]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden h-[476px] w-full max-w-[474px] shrink-0 overflow-hidden rounded-2xl lg:block">
          <Image
            src="/images/company-careers/recruitment-process.jpg"
            alt="Zoiko Rides recruiting team in an interview discussion"
            fill
            unoptimized
            className="object-cover"
            sizes="474px"
          />
        </div>
      </div>
    </section>
  );
}
