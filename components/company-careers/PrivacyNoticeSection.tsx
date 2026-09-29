import Link from "next/link";

export default function PrivacyNoticeSection() {
  return (
    <section className="w-full px-6 py-16 lg:px-[140px] lg:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8">
        <h2 className="font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
          Candidate privacy
        </h2>
        <div className="w-full rounded-lg border-l-4 border-[#2563eb] bg-[#f0f7ff] px-8 py-8">
          <p className="text-[14.4px] leading-[23px] text-[#111827]">
            <span className="font-bold">Your data privacy matters:</span>{" "}
            When you apply, you&apos;ll be directed to our recruiting system
            where you&apos;ll have the opportunity to review our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#2563eb] hover:underline"
            >
              applicant privacy notice
            </Link>{" "}
            before sharing any personal information. We collect only what&apos;s
            necessary to evaluate your application and communicate with you
            about opportunities. You can learn more about how we handle your
            data in our full privacy policy.
          </p>
        </div>
      </div>
    </section>
  );
}
