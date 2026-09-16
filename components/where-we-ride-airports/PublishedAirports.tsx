import { ScrollReveal } from "@/components/shared/ScrollReveal";

const publishedAirports = [
  { code: "JFK", codeColor: "text-[#4A5FD9]", name: "John F. Kennedy", location: "New York, NY", dropoff: false, pickup: true, status: "Limited Hours", image: "/where-we-ride-airports/airport-jfk.png" },
  { code: "LAX", codeColor: "text-[#4A5FD9]", name: "Los Angeles International", location: "Los Angeles, CA", dropoff: true, pickup: true, status: "Active", image: "/where-we-ride-airports/airport-lax.png" },
  { code: "ORD", codeColor: "text-[#E07B3B]", name: "Chicago O'Hare", location: "Chicago, IL", dropoff: true, pickup: true, status: "Active", image: "/where-we-ride-airports/airport-ord.png" },
  { code: "DEN", codeColor: "text-[#4A5FD9]", name: "Denver International", location: "Denver, CO", dropoff: false, pickup: true, status: "Limited Hours", image: "/where-we-ride-airports/airport-den.png" },
  { code: "MIA", codeColor: "text-[#4A5FD9]", name: "Miami International", location: "Miami, FL", dropoff: true, pickup: true, status: "Active", image: "/where-we-ride-airports/airport-mia.png" },
  { code: "SFO", codeColor: "text-[#4A5FD9]", name: "San Francisco International", location: "San Francisco, CA", dropoff: true, pickup: true, status: "Active", image: "/where-we-ride-airports/airport-sfo.png" },
];

export function PublishedAirports() {
  return (
    <section id="published" className="w-full py-20 px-6 bg-white">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-2xl">
          <h2 className="text-[#12131C] text-4xl md:text-[42px] font-bold font-['Space_Grotesk'] mb-4">
            Published airports
          </h2>
          <p className="text-slate-500 text-base font-['Inter'] leading-7">
            All airports where Zoiko Rides currently provides service information. Click any airport to
            view details.
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-6 w-full">
          {publishedAirports.map((airport, idx) => (
            <ScrollReveal key={airport.code} delay={idx * 0.08} className="flex">
              <div className="w-[365px] h-[458px] bg-[#FFFFFF] rounded-2xl border border-[#D1D3D8] overflow-hidden flex flex-col hover:shadow-md transition-shadow group cursor-pointer">
                {/* Image */}
                <div className="h-52 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={airport.image}
                    alt={airport.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card body */}
                <div className="p-5 flex flex-col flex-1 gap-4">
                  {/* Code + Name + Location */}
                  <div>
                    <span className={`text-xs font-semibold font-['Space_Grotesk'] tracking-wider uppercase ${airport.codeColor}`}>
                      {airport.code}
                    </span>
                    <h3 className="text-[#12131C] text-xl font-bold font-['Space_Grotesk'] mt-1">
                      {airport.name}
                    </h3>
                    <p className="text-slate-500 text-sm font-['Inter'] mt-0.5">{airport.location}</p>
                  </div>

                  {/* Badges */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {airport.pickup && (
                      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-600 text-xs font-semibold font-['Inter'] rounded-full border border-emerald-200">
                        Pickup Available
                      </span>
                    )}
                    {airport.dropoff && (
                      <span className="px-3 py-1.5 bg-orange-50 text-orange-500 text-xs font-semibold font-['Inter'] rounded-full border border-orange-200">
                        Drop-off Available
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t border-[#D1D3D8] flex justify-between items-center">
                    <span className="text-emerald-500 text-xs font-semibold font-['Inter'] flex items-center gap-1">
                      ✓ {airport.status}
                    </span>
                    <span className="text-[#4A5FD9] text-xs font-semibold font-['Inter'] group-hover:underline inline-flex items-center gap-1">
                      View details
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

