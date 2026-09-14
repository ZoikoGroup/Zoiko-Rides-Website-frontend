export default function PrivacyAndSecurity() {
  const checks = [
    "Identity documents are encrypted and access-controlled",
    "Verification results never appear in marketing analytics",
    "Your application data is not indexed or shared publicly",
    "Data retention follows strict legal and policy requirements",
    "You can request to review, update, or delete your information",
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[140px] flex flex-col items-center">
        <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-heading tracking-tight text-center mb-12">
          Privacy & Security
        </h2>

        <div className="bg-blue-50/50 border-l-4 border-blue-600 rounded-2xl p-8 max-w-[900px] w-full shadow-sm">
          <h3 className="text-2xl font-bold text-blue-600 font-heading mb-4">
            How we protect your information
          </h3>
          <p className="text-base text-gray-700 leading-relaxed mb-6">
            We collect only the information required by approved policy and onboarding standards. Your sensitive data—<br className="hidden md:block" />identity documents, verification results, and financial information—receives special protection.
          </p>
          
          <ul className="flex flex-col gap-3 mb-6">
            {checks.map((check, idx) => (
              <li key={idx} className="flex items-start text-gray-700 text-base leading-relaxed">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                {check}
              </li>
            ))}
          </ul>
          
          <p className="text-sm text-gray-600">
            Questions about your data? <a href="#" className="text-blue-600 font-semibold underline hover:text-blue-800">Review our privacy policy</a> or contact support.
          </p>
        </div>
      </div>
    </section>
  );
}
