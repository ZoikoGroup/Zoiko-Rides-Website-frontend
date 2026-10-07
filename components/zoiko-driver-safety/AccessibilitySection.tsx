import Image from "next/image";

export default function AccessibilitySection() {
  const badges = [
    "Keyboard / switch reachable",
    "Screen reader announced",
    "Text + icon, never color alone",
    "Works without JavaScript",
  ];

  return (
    <section id="accessibility" className="w-full max-w-6xl mx-auto px-4 py-12 scroll-mt-20">
      {/* Section Header */}
      <div className="mb-8">
        <span className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
          Critical actions, for everyone
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mt-1">
          Accessibility & safety assistance
        </h2>
      </div>

      {/* Main Card Container */}
      <div className="bg-[#F5F4F1] border border-neutral-200/80 shadow-sm rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Content & Badges */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4 text-neutral-600 text-base leading-relaxed">
              <p>
                Emergency actions use large, keyboard- and switch-reachable
                targets. Every critical action announces its purpose and state
                to screen readers — never icon-only, and never dependent on
                color alone.
              </p>
              <p>
                No critical instruction moves automatically, and reduced motion
                is honored throughout. Copy stays short and imperative, with one
                decision per block.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {badges.map((badge, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E4E2DB] text-[#2457FF] text-xs font-medium shadow-2xs"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-md aspect-[16/10]">
            <Image
              src="/images/driver/4.png"
              alt="Team working in a vehicle"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
