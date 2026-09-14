import Image from "next/image";

export default function WhatIsDriverApp() {
  const cards = [
    {
      title: "App, not eligibility",
      description: "The app UI does not invent eligibility. Readiness combines verified identity, driver credentials, vehicle eligibility and market policy.",
      icon: "2235564 1.png" // Target icon
    },
    {
      title: "Earnings & payouts",
      description: "Track earnings, payout summary, payout schedule for controlled driver trips execution, pay status report exactly.",
      icon: "9162786 1.png" // Money icon
    },
    {
      title: "Safety & appeals",
      description: "App tools and adverse actions have located evidence and review paths on human governance where applicable.",
      icon: "1962520 1.png" // Shield icon
    }
  ];

  return (
    <section className="bg-[#FBFCFF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight">What the Driver app is</h2>
          <p className="text-[17px] text-gray-600 leading-[1.6] font-sans">
            The Driver app is the driver channel for the source-governed driver journey. It gives you tools for identity and readiness context,<br className="hidden md:block"/>
            availability, ride offers, navigation context, trip execution, earnings, payout status, safety and appeals with each outcome controlled by<br className="hidden md:block"/>
            the authoritative Zoiko Rides domains.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition-shadow hover:shadow-md">
              <div className="w-12 h-12 bg-[#f0f4f8] rounded-xl mb-6 flex items-center justify-center p-2.5">
                <div className="relative w-full h-full">
                  <Image src={`/images/zoikoRider_DriverResource_driver_app/${card.icon}`} alt={card.title} fill className="object-contain" />
                </div>
              </div>
              <h3 className="text-[20px] font-semibold text-gray-900 mb-3 font-heading tracking-tight">{card.title}</h3>
              <p className="text-[15px] text-gray-600 leading-[1.6] flex-grow font-sans">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
