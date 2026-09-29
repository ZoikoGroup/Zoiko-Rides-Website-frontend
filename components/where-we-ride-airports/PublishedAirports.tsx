import { ScrollReveal } from "@/components/shared/ScrollReveal";

const publishedAirports = [
  {
    code: "JFK",
    codeColor: "text-[#4A5FD9]",
    name: "John F. Kennedy",
    location: "New York, NY",
    dropoff: false,
    pickup: true,
    status: "Limited Hours",
    image: "/where-we-ride-airports/airport-jfk.png",
  },
  {
    code: "LAX",
    codeColor: "text-[#4A5FD9]",
    name: "Los Angeles International",
    location: "Los Angeles, CA",
    dropoff: true,
    pickup: true,
    status: "Active",
    image: "/where-we-ride-airports/airport-lax.png",
  },
  {
    code: "ORD",
    codeColor: "text-[#E07B3B]",
    name: "Chicago O'Hare",
    location: "Chicago, IL",
    dropoff: true,
    pickup: true,
    status: "Active",
    image: "/where-we-ride-airports/airport-ord.png",
  },
  {
    code: "DEN",
    codeColor: "text-[#4A5FD9]",
    name: "Denver International",
    location: "Denver, CO",
    dropoff: false,
    pickup: true,
    status: "Limited Hours",
    image: "/where-we-ride-airports/airport-den.png",
  },
  {
    code: "MIA",
    codeColor: "text-[#4A5FD9]",
    name: "Miami International",
    location: "Miami, FL",
    dropoff: true,
    pickup: true,
    status: "Active",
    image: "/where-we-ride-airports/airport-mia.png",
  },
  {
    code: "SFO",
    codeColor: "text-[#4A5FD9]",
    name: "San Francisco International",
    location: "San Francisco, CA",
    dropoff: true,
    pickup: true,
    status: "Active",
    image: "/where-we-ride-airports/airport-sfo.png",
  },
];

export function PublishedAirports() {
  return (
    <section id="published" className="w-full bg-white px-6 py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12">
        <ScrollReveal className="max-w-2xl text-center">
          <h2 className="mb-4 font-['Space_Grotesk'] text-4xl font-bold text-[#12131C] md:text-[42px]">
            Published airports
          </h2>

          <p className="font-['Inter'] text-base leading-7 text-slate-500">
            All airports where Zoiko Rides currently provides service
            information. Click any airport to view details.
          </p>
        </ScrollReveal>

        <div className="flex w-full flex-wrap justify-center gap-6">
          {publishedAirports.map((airport, idx) => (
            <ScrollReveal
              key={airport.code}
              delay={idx * 0.08}
              className="flex"
            >
              <div className="group flex h-[458px] w-[365px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#D1D3D8] bg-[#FFFFFF] transition-shadow hover:shadow-md">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={airport.image}
                    alt={airport.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col gap-4 p-5">
                  {/* Code + Name + Location */}
                  <div>
                    <span
                      className={`font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider ${airport.codeColor}`}
                    >
                      {airport.code}
                    </span>

                    <h3 className="mt-1 font-['Space_Grotesk'] text-xl font-bold text-[#12131C]">
                      {airport.name}
                    </h3>

                    <p className="mt-0.5 font-['Inter'] text-sm text-slate-500">
                      {airport.location}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {airport.pickup && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-['Inter'] text-xs font-semibold text-emerald-600">
                        Pickup Available
                      </span>
                    )}

                    {airport.dropoff && (
                      <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 font-['Inter'] text-xs font-semibold text-orange-500">
                        Drop-off Available
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-[#D1D3D8] pt-4">
                    <span className="flex items-center gap-1 font-['Inter'] text-xs font-semibold text-emerald-500">
                      ✓ {airport.status}
                    </span>

                    {/* View details - commented out */}
                    {/*
                    <span className="inline-flex items-center gap-1 font-['Inter'] text-xs font-semibold text-[#4A5FD9] group-hover:underline">
                      View details
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M3 8H13M13 8L9 4M13 8L9 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    */}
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
