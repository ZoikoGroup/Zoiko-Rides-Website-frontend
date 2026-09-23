import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow } from "@/components/shared/SectionUI";

type Stage = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  rows: [string, string][];
};

const stages: Stage[] = [
  {
    eyebrow: "Before pickup",
    title: "Know who's coming, before they arrive",
    description:
      "Once you're matched, you'll see your driver and vehicle identity, an estimated arrival time, and how to make contact if needed.",
    image: "/images/ride/before-pickup.webp",
    imageAlt: "App screen showing the assigned driver, vehicle and pickup spot",
    rows: [
      ["Driver & vehicle identity", "Shown once assigned"],
      ["ETA", "Estimated, updates live"],
      ["Reassignment", "Can happen — you're told plainly"],
    ],
  },
  {
    eyebrow: "During the ride",
    title: "Live status, the whole way",
    description:
      "Trip state, route and ETA stay current from the canonical trip context — with safety and contact controls always one tap away.",
    image: "/images/ride/during-ride.webp",
    imageAlt: "App screen showing a ride in progress with live route",
    rows: [
      ["Trip status", "Live, canonical"],
      ["Route & ETA", "Updates as conditions change"],
      ["Safety controls", "Always accessible"],
    ],
  },
  {
    eyebrow: "After the ride",
    title: "Your record, and a clear next step",
    description:
      "Once you've arrived, you'll get your trip record and can rate — with an easy path to support if anything about the ride needs attention.",
    image: "/images/ride/after-ride.webp",
    imageAlt: "App screen showing a completed ride with receipt and rating",
    rows: [
      ["Receipt", "Available after completion"],
      ["Rating", "Optional, two-way"],
      ["Issue with the ride", "Routed to Rider Support"],
    ],
  },
];

export default function RideTripStages() {
  return (
    <>
      {stages.map((stage, index) => {
        const imageFirst = index % 2 === 1;

        return (
          <section
            key={stage.eyebrow}
            className="w-full border-b border-[#e8e4dc] bg-white py-12 sm:py-16"
          >
            <div className="mx-auto grid w-full max-w-[1160px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
              <ScrollReveal
                className={`flex flex-col gap-5 ${imageFirst ? "lg:order-2" : ""}`}
              >
                <Eyebrow>{stage.eyebrow}</Eyebrow>

                <div className="flex flex-col gap-3">
                  <h2 className="font-['Space_Grotesk'] text-2xl font-bold leading-tight text-[#0f1a2e] sm:text-3xl sm:leading-8">
                    {stage.title}
                  </h2>
                  <p className="font-['Inter'] text-base leading-6 text-[#4b505a]">
                    {stage.description}
                  </p>
                </div>

                <dl className="flex flex-col pt-1">
                  {stage.rows.map(([label, value], rowIndex) => (
                    <div
                      key={label}
                      className={`flex items-start justify-between gap-4 py-2.5 ${
                        rowIndex < stage.rows.length - 1 ? "border-b border-[#e8e4dc]" : ""
                      }`}
                    >
                      <dt className="font-['Inter'] text-xs leading-5 text-[#6b6f78]">
                        {label}
                      </dt>
                      <dd className="text-right font-['Inter'] text-xs font-medium leading-5 text-[#0f1a2e]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </ScrollReveal>

              <ScrollReveal
                delay={0.15}
                className={`flex justify-center ${imageFirst ? "lg:order-1" : ""}`}
              >
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  className="h-auto w-50 drop-shadow-xl sm:w-55"
                />
              </ScrollReveal>
            </div>
          </section>
        );
      })}
    </>
  );
}
