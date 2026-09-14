export default function YourApplicationProgress() {
  const items = [
    { title: "Identity Information", status: "✓ Completed", statusColor: "text-green-800 bg-green-100" },
    { title: "Identity Verification", status: "Pending", statusColor: "text-amber-700 bg-amber-100" },
    { title: "License & Compliance Evidence", status: "Next Step", statusColor: "text-amber-700 bg-amber-100" },
    { title: "Vehicle Information", status: "Not Started", statusColor: "text-amber-700 bg-amber-100" },
    { title: "Review & Submit", status: "Locked", statusColor: "text-amber-700 bg-amber-100" },
  ];

  return (
    <section className="bg-[#fbfcff] py-16 md:py-24">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-heading tracking-tight mb-4">
            Your Application
          </h2>
          <p className="text-lg text-gray-600">
            You&apos;re 25% complete. Continue where you left off.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex justify-between items-center mb-3 text-sm font-semibold text-gray-700">
            <span>Application Progress</span>
            <span>Step 3 of 12</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-1/4 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {items.map((item, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 font-heading">
                {item.title}
              </h3>
              <span className={`px-4 py-1.5 rounded-lg text-sm font-semibold ${item.statusColor}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
