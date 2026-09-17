const cards = [
  {
    emoji: "🛡️",
    title: "Verified drivers",
    description:
      "All drivers complete background checks and vehicle inspections before going live.",
  },
  {
    emoji: "🆘",
    title: "In-ride safety",
    description:
      "Emergency SOS, trip tracking, ride history and more help keep you safe during your journey.",
  },
  {
    emoji: "🤝",
    title: "Consistent experience",
    description:
      "Whether your driver is directly with us or from a partner, you get the same safety standards and support.",
  },
];

export default function SafetyNetworkSection() {
  return (
    <section className="order-8 w-full bg-[#f3f4f6] py-8 lg:hidden">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-6 sm:px-10">
        <div className="flex flex-col items-start gap-3">
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937]">
            Safety and local network
          </h2>
          <p className="font-['Inter'] text-[17px] leading-[27.2px] text-[#111827]">
            Your safety is built into every ride. We maintain strict
            standards for driver background checks, vehicle inspections, and
            in-ride safety features. When you request a ride, eligible
            supply may come from directly onboarded Zoiko Rides drivers or
            from approved partner fleets—all operating under the same
            safety standards.
          </p>
        </div>

        <div className="flex w-full flex-col gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative flex flex-col gap-[15px] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563eb] to-[#ff6b35]" />
              <div className="flex size-11 items-center justify-center rounded-xl border border-[#2563eb]/20 bg-gradient-to-br from-[#2563eb]/15 to-[#2563eb]/5">
                <span className="text-2xl leading-none" aria-hidden>
                  {card.emoji}
                </span>
              </div>
              <h3 className="font-['Space_Grotesk'] text-[17.6px] font-semibold leading-[28.16px] text-[#1f2937]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
