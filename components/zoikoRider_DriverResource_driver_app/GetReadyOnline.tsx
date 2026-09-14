import Image from "next/image";
import Link from "next/link";

export default function GetReadyOnline() {
  const steps = [
    "Identity verification",
    "Driver documents",
    "Vehicle verification",
    "Market & policy readiness"
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          <div className="w-full lg:w-[45%] space-y-6">
            <div className="max-w-[556px]">
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight leading-tight">
                Get ready before you go online
              </h2>
              <p className="text-[17px] text-gray-600 leading-[1.6] font-sans">
                Driver readiness combines identity verification, driver credentials, vehicle eligibility, applicable market policy and any active restrictions. The app presents this readiness but does not make legal requirements optional.
              </p>
              
              <ul className="space-y-4 pt-6 pb-8">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-gray-700">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[15px] text-gray-700 font-sans">{step}</span>
                  </li>
                ))}
              </ul>

              <Link href="#" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-md text-white bg-[#2457ff] hover:bg-blue-700 transition-colors">
                Get the Driver app
              </Link>
            </div>
          </div>
          
          <div className="w-full lg:w-[50%]">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]">
              <Image src="/images/zoikoRider_DriverResource_driver_app/get-ready-online.png" alt="Get ready before you go online" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
