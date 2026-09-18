const cards = [
  {
    emoji: "🗺️",
    title: "Published coverage",
    description:
      "We check first: Is your journey within a published service area? This page can help confirm that.",
  },
  {
    emoji: "🎯",
    title: "Product eligibility",
    description:
      "Based on the journey and market, certain ride types may or may not be available. The ride flow shows what's allowed.",
  },
  {
    emoji: "⚡",
    title: "Live supply",
    description:
      "When you request, the system searches for available drivers meeting your journey's requirements right now.",
  },
  {
    emoji: "💰",
    title: "Quote and price",
    description:
      "You see a signed price quote before confirming. That's your binding commercial offer for this specific journey.",
  },
  {
    emoji: "✅",
    title: "Booking and fulfillment",
    description:
      "Once you confirm, we enter into a booking with you. Assignment and the actual trip follow from there.",
  },
];

export default function TrustCardsSection() {
  return (
    <section className="order-7 w-full bg-white py-8 lg:hidden">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-6 sm:px-10">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937]">
            What is decided when
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#6b7280]">
            Different parts of your ride are confirmed at different stages.
            Here&apos;s what happens when:
          </p>
        </div>

        <div className="flex w-full flex-col gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8"
            >
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#2563eb] to-[#ff6b35]" />
              <div className="flex items-center gap-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#2563eb]/10">
                  <span className="text-xl leading-none" aria-hidden>
                    {card.emoji}
                  </span>
                </div>
                <h3 className="font-['Space_Grotesk'] text-[16.8px] font-semibold leading-[26.88px] text-[#1f2937]">
                  {card.title}
                </h3>
              </div>
              <p className="font-['Inter'] text-[14.4px] leading-[23px] text-[#6b7280]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
