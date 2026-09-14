import Image from "next/image";
import Link from "next/link";

export default function HowDriverAppWorks() {
  const steps = [
    {
      title: "Get ready",
      description: "Complete registration, identity verification, driver and vehicle compliance, and readiness checks. Requirements vary by market policy.",
      icon: "source/3151348 1.png"
    },
    {
      title: "Go online",
      description: "Manage your availability and location consent. Fresh location and readiness are part of receiving work.",
      icon: "source/World grid.png"
    },
    {
      title: "Review ride offers",
      description: "Receive time-bounded offers with earning basis and constraints. Eligibility and assignment remain governed by the platform.",
      icon: "source/Discount.png"
    },
    {
      title: "Pick up & drive",
      description: "Use navigation, arrival verification, and the canonical active-trip flow. Safety controls are available throughout.",
      icon: "source/Car.png"
    },
    {
      title: "Complete the trip",
      description: "Finalize the trip and view your earnings breakdown after completion. Trip history is never silently rewritten.",
      icon: "source/Approved.png"
    },
    {
      title: "Track payouts",
      description: "View ledger-derived payout status and account context. Statements and history remain transparent and auditable.",
      icon: "source/Credit card.png"
    }
  ];

  return (
    <section className="bg-[#F0F8FF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight">
            How the Driver app works
          </h2>
          <p className="text-[17px] text-gray-600 leading-[1.6] font-sans">
            The driver journey follows a logical, chronological flow through readiness, availability, work, and payout.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start transition-shadow hover:shadow-md">
              <div className="w-10 h-10 mb-6 relative">
                {/* Fallback to gray circle if image fails to load during dev */}
                <div className="absolute inset-0 bg-gray-100 rounded-full"></div>
                <Image 
                  src={`/images/zoikoRider_DriverResource_driver_app/${step.icon}`} 
                  alt={step.title} 
                  fill 
                  className="object-contain relative z-10" 
                />
              </div>
              <h3 className="text-[20px] font-semibold text-gray-900 mb-3 font-heading tracking-tight">{step.title}</h3>
              <p className="text-[15px] text-gray-600 leading-[1.6] flex-grow font-sans mb-6">{step.description}</p>
              
              <Link href="#" className="text-[#2457ff] text-[15px] font-semibold hover:underline flex items-center gap-1 mt-auto">
                Learn more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
