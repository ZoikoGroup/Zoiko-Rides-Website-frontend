import Link from "next/link";

export default function SafetyAccountProtections() {
  const cards = [
    {
      title: "Driver safety",
      description: "The canonical driver experience includes a dedicated Safety / SOS entry. Emergency processes and integrations are market-policy controlled.",
      linkText: "Explore Safety",
      linkHref: "#"
    },
    {
      title: "Account status",
      description: "The canonical Account Status surface shows your account context, restrictions, and decision basis. You can understand why any restrictions exist.",
      linkText: "Explore Account",
      linkHref: "#"
    },
    {
      title: "Human review & appeal",
      description: "Defined adverse actions have a human-review and appeal path. We believe in transparent, evidence-first governance of account decisions.",
      linkText: "Learn about appeals",
      linkHref: "#"
    }
  ];

  return (
    <section className="bg-[#FBFCFF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight">
            Safety and account protections
          </h2>
          <div className="max-w-[700px] mx-auto">
            <p className="text-[17px] text-gray-600 leading-[1.6] font-sans">
              Your safety and account integrity are paramount. The Driver app includes dedicated safety controls and transparent account management.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition-shadow hover:shadow-md">
              <h3 className="text-[20px] font-semibold text-gray-900 mb-3 font-heading tracking-tight">{card.title}</h3>
              <p className="text-[15px] text-gray-600 leading-[1.6] flex-grow font-sans mb-6">{card.description}</p>
              
              <Link href={card.linkHref} className="text-[#2457ff] text-[15px] font-semibold hover:underline flex items-center gap-1 mt-auto">
                {card.linkText}
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
