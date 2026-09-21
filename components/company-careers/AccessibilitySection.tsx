import Link from "next/link";

export default function AccessibilitySection() {
  return (
    <section className="w-full bg-[#111827] px-6 py-16 lg:px-[140px] lg:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-white lg:text-[40px] lg:leading-[64px]">
            Accessibility &amp; accommodations
          </h2>
          <p className="max-w-[700px] font-normal text-[17px] leading-[27.2px] text-[#fbfcff]">
            We&apos;re committed to providing an accessible application
            experience. If you need accommodations or assistance, please let
            us know.
          </p>
        </div>
        <div className="w-full rounded-lg border-l-4 border-[#2563eb] bg-[#f0f7ff] px-8 py-8">
          <p className="text-[14.4px] leading-[23px] text-[#111827]">
            <span className="font-bold">Accessible application support:</span>{" "}
            If you need accessibility accommodations during the application
            process or have questions about how we support candidates with
            different needs, please{" "}
            <Link
              href="/accessibility"
              className="font-medium text-[#2563eb] hover:underline"
            >
              contact our recruiting team
            </Link>
            . We&apos;re here to help ensure you can fully participate in our
            process.
          </p>
        </div>
      </div>
    </section>
  );
}
