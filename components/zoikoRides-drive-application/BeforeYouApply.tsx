import Image from "next/image";
import Link from "next/link";

export default function BeforeYouApply() {
  const steps = [
    {
      number: "1",
      title: "Review Requirements",
      desc: "Understand what your approved<br className=\"hidden md:block\" />market requires for driver eligibility,<br className=\"hidden md:block\" />documents, and compliance.",
    },
    {
      number: "2",
      title: "Complete Application",
      desc: "Provide identity information,<br className=\"hidden md:block\" />personal details, and any required<br className=\"hidden md:block\" />policy information through our<br className=\"hidden md:block\" />secure form.",
    },
    {
      number: "3",
      title: "Verification & Evidence",
      desc: "Upload license, compliance<br className=\"hidden md:block\" />documents, vehicle information,<br className=\"hidden md:block\" />and complete any required identity<br className=\"hidden md:block\" />verification checks.",
    },
    {
      number: "4",
      title: "Follow Status",
      desc: "Submit your application and monitor<br className=\"hidden md:block\" />authoritative status updates.<br className=\"hidden md:block\" />Eligibility and readiness are<br className=\"hidden md:block\" />determined separately.",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[140px] flex flex-col gap-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-heading tracking-tight mb-4">
            Before you apply
          </h2>
          <p className="text-lg text-gray-600">
            The application process follows four conceptual phases. Here&apos;s what to expect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.number} className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
              <div className="w-[50px] h-[50px] rounded-full bg-[#2563ff] flex items-center justify-center text-white text-2xl font-bold mb-6">
                {step.number}
              </div>
              <h3 className="text-lg font-bold text-gray-900 font-heading mb-3">
                {step.title}
              </h3>
              <p 
                className="text-[15px] text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: step.desc }}
              />
            </div>
          ))}
        </div>

        <div className="bg-white border-2 border-[#2563ff] rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="flex-1 flex flex-col gap-3">
            <h3 className="text-xl font-bold text-gray-900 font-heading">
              Review Current Requirements
            </h3>
            <p className="text-base text-gray-600 leading-relaxed">
              Requirements can vary by your approved market and application path. Before you start your application, review the exact documents and eligibility criteria for your location.
            </p>
            <Link href="#" className="text-[#2563ff] font-semibold text-base mt-2 inline-flex items-center hover:underline">
              View Requirements →
            </Link>
          </div>
          <div className="relative w-full md:w-[200px] h-[150px] rounded-xl overflow-hidden shrink-0">
            <Image 
              src="/images/zoikoRides-drive-application/requirements-review.png" 
              alt="Requirements documentation review" 
              fill 
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
