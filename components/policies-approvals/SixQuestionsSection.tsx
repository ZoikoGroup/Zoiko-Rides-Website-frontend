import { Users, Car, Clock, MapPin, CreditCard, UserCheck } from "lucide-react";

interface QuestionCard {
  title: string;
  description: string;
}

const QUESTIONS: QuestionCard[] = [
  {
    title: "Who",
    description: "Which travelers, delegates, teams or roles a rule covers.",
  },
  {
    title: "What",
    description: "Which ride types and services are in scope.",
  },
  {
    title: "When",
    description: "Time, date or schedule conditions.",
  },
  {
    title: "Where",
    description: "Locations, markets or zones, where supported.",
  },
  {
    title: "Cost",
    description: "Who pays: cost centers or spending limits, where supported.",
  },
  {
    title: "Booking role",
    description: "Who can book for whom, including delegates.",
  },
];

export default function SixQuestionsSection() {
  return (
    <section className="w-full bg-black text-white py-16 lg:py-24 border-b border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-blue-900/40">
          <div className="lg:col-span-8">
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight font-heading mt-2">
              Six questions every policy answers
            </h2>
          </div>
          <br/>
          <div className="lg:col-span-4">
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              These are general concepts. Not every condition or combination is available in every
              market. Your policy settings show what’s supported.
            </p>
          </div>
        </div>

        {/* 6 Questions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {QUESTIONS.map((item, idx) => {
            return (
              <div
                key={idx}
                className="bg-black/10 border border-blue-900/40 hover:border-blue-500/50 rounded-2xl p-7 flex flex-col justify-between transition-all group"
              >
                <div>
                 
                  <h3 className="text-2xl sm:text-3xl font-semibold font-heading text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
