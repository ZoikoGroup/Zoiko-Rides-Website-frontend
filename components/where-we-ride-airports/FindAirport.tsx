import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FindAirport() {
  return (
    <section id="search" className="w-full py-20 px-6 md:px-36 bg-[#FBFCFF]">
      <div className="w-full max-w-[1240px] mx-auto flex flex-col items-center gap-12">
        
        {/* Section Header */}
        <ScrollReveal className="w-full flex flex-col items-center text-center gap-4">
          <h2 className="text-[#1A1D29] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
            Find your airport
          </h2>
          <div className="w-full max-w-[700px] mx-auto">
            <p className="text-neutral-500 text-base font-normal font-['Inter'] leading-6 text-center">
              Search for an airport to view available services, pickup and drop-off information, and <br className="hidden sm:inline" />
              current service status.
            </p>
          </div>
        </ScrollReveal>
        
        {/* Search Card Container matching Figma */}
        <ScrollReveal className="w-full max-w-[1040px] mx-auto self-stretch px-6 md:px-12 py-12 bg-white rounded-2xl shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] inline-flex flex-col justify-start items-start gap-8">
          <div className="self-stretch w-full inline-flex flex-col md:flex-row justify-between items-center gap-8">
            
            {/* Input Container */}
            <div className="flex-1 w-full min-w-0 inline-flex flex-col justify-center items-start">
              <div className="self-stretch px-4 py-3.5 bg-white rounded-xl outline outline-2 outline-offset-[-2px] outline-[#D1D3D8] focus-within:outline-[#4A5FD9] inline-flex justify-center items-start overflow-hidden">
                <div className="flex-1 inline-flex flex-col justify-start items-start overflow-hidden">
                  <input 
                    type="text" 
                    placeholder="Search by airport name, city, or airport code (e.g., JFK, LAX, Denver)..."
                    className="w-full bg-transparent border-none outline-none text-neutral-500 text-base font-normal font-['Inter'] placeholder:text-neutral-500"
                  />
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button className="w-full md:w-auto px-8 py-3.5 bg-[#4A5FD9] hover:bg-[#3b4ec2] transition-colors rounded-xl inline-flex flex-col justify-center items-center shrink-0">
              <span className="text-center justify-center text-white text-sm font-semibold font-['Space_Grotesk']">
                Search
              </span>
            </button>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}