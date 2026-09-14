import Image from "next/image";
import Link from "next/link";

export default function GetDriverApp() {
  return (
    <section className="bg-[#FBFCFF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-gray-900 mb-4 font-heading tracking-tight">
          Get the Driver app
        </h2>
        <p className="text-[17px] text-gray-600 font-sans mb-16">
          Download the Driver app from your device's official app store to get started with your driver journey.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-12 lg:gap-24">
          
          {/* Phone and Buttons */}
          <div className="flex flex-col items-center w-full">
            <div className="relative w-full max-w-[360px] md:max-w-[400px] aspect-square mb-6 rounded-3xl overflow-hidden shadow-sm">
              <Image 
                src="/images/zoikoRider_DriverResource_driver_app/source/source/get-app-phone.png" 
                alt="Zoiko Rides app on Google Play" 
                fill 
                className="object-contain" 
              />
            </div>
            <div className="flex gap-4">
              <Link href="#" className="px-5 py-2 bg-[#F58220] hover:bg-[#e07519] text-white text-[13px] font-semibold rounded-md transition-colors shadow-sm">
                Download for iOS
              </Link>
              <Link href="#" className="px-5 py-2 bg-[#F58220] hover:bg-[#e07519] text-white text-[13px] font-semibold rounded-md transition-colors shadow-sm">
                Download for Android
              </Link>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center w-[220px] h-[220px]">
              <div className="relative w-[140px] h-[140px] mb-3">
                <Image 
                  src="/images/zoikoRider_DriverResource_driver_app/source/source/get-app-qr.png" 
                  alt="QR Code" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <span className="text-gray-500 text-[11px] font-sans tracking-wide">Scan to download app</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
