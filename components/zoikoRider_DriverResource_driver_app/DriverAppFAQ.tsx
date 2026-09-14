'use client';
import { useState } from "react";

export default function DriverAppFAQ() {
  const faqs = [
    {
      question: "Does downloading the app mean I'm approved to drive?",
      answer: "No. Driver readiness depends on verified identity, driver and vehicle eligibility, applicable market policy and any account restrictions. The app helps manage your readiness, but installing it alone does not make you eligible to drive."
    },
    {
      question: "How do ride offers work?",
      answer: "The app can present time-bounded ride offers with an earning basis and required trip constraints where lawful. Offer content varies by your market policy."
    },
    {
      question: "Can I see my earnings in the app?",
      answer: "Yes. The canonical driver experience includes a Driver Earnings & Fare Breakdown surface showing your exact earnings basis for each trip."
    },
    {
      question: "How do payouts work?",
      answer: "Statements and payout status are ledger-derived and fully transparent. You can track your account status and history transparently."
    },
    {
      question: "What if my account is restricted?",
      answer: "The Account Status surface shows your account context and decision basis. Defined adverse actions have a human-review and appeal path."
    },
    {
      question: "Where can I get help?",
      answer: "Use the dedicated Support resource in Driver Resources. Safety emergencies should use the dedicated Safety / SOS entry."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBFCFF] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-12 text-center font-heading tracking-tight">
          Frequently asked questions
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
              <button 
                className="w-full text-left py-4 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-[17px] font-semibold text-gray-900 font-sans pr-8">{faq.question}</span>
                <span className="text-gray-900 flex-shrink-0 transition-transform duration-200" style={{ transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-[15px] text-gray-600 font-sans pb-4 pr-12 leading-[1.6]">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
