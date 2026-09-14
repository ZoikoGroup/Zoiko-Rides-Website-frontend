export default function ApplicationStatus() {
  return (
    <section className="bg-[#f9fafb] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[140px] flex flex-col gap-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-heading tracking-tight mb-4">
            Application Status
          </h2>
          <p className="text-lg text-gray-600">
            Your application is currently in progress. Here&apos;s what&apos;s happening next.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Confirmed */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col items-start shadow-sm h-full">
            <div className="bg-green-100 text-green-800 text-xs font-bold tracking-[0.6px] px-4 py-1.5 rounded-full mb-4">
              VERIFIED
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-heading mb-3">
              Identity Confirmed
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              Your identity information was successfully verified on March 15, 2024.
            </p>
          </div>

          {/* Action Required */}
          <div className="bg-white border-2 border-orange-500/60 rounded-3xl p-8 flex flex-col items-start shadow-sm h-full bg-gradient-to-br from-white/40 to-amber-100/40">
            <div className="bg-orange-200/50 text-orange-800 text-xs font-bold tracking-[0.6px] px-4 py-1.5 rounded-full mb-4">
              ACTION REQUIRED
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-heading mb-3">
              License Verification Pending
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-4">
              We received your license upload. Verification is in progress. This typically takes 1-2 business days.
            </p>
            <button className="text-blue-600 font-semibold text-base hover:underline mt-auto">
              Complete Verification →
            </button>
          </div>

          {/* Pending */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col items-start shadow-sm h-full">
            <div className="bg-blue-100 text-blue-800 text-xs font-bold tracking-[0.6px] px-4 py-1.5 rounded-full mb-4">
              PENDING
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-heading mb-3">
              Vehicle Documentation
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              Once your license is verified, you&apos;ll be able to proceed with vehicle registration and insurance verification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
