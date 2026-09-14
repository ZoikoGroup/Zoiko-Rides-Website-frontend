import Image from "next/image";

export default function ControlAvailability() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          <div className="w-full lg:w-[50%]">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]">
              <Image src="/images/zoikoRider_DriverResource_driver_app/control-availability.png" alt="Control availability and review ride offers" fill className="object-contain" />
            </div>
          </div>

          <div className="w-full lg:w-[45%] space-y-6">
            <div className="max-w-[556px]">
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6 font-heading tracking-tight leading-tight">
                Control availability and review ride offers
              </h2>
              <p className="text-[17px] text-gray-600 leading-[1.6] font-sans mb-6">
                The Driver app supports online/offline availability with location consent and state. Live availability is source-controlled; location must be current for operational safety and accuracy.
              </p>
              <p className="text-[17px] text-gray-600 leading-[1.6] font-sans">
                Eligible ride offers can present the earning basis, expiry and required trip constraints where lawful. Offer content varies by your market policy.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
