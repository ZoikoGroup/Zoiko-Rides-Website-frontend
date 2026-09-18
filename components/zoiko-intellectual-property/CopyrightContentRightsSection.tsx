import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    photo: "/images/zoiko-intellectual-property/website-app-content-photo.jpg",
    alt: "A person browsing the Zoiko Rides website on a laptop",
    title: "Website & App Content",
    description:
      "All website and application content is owned by Zoiko Rides Inc. Reproduction requires explicit written permission.",
  },
  {
    photo: "/images/zoiko-intellectual-property/media-photography-photo.jpg",
    alt: "A collage of promotional photography tiles",
    title: "Media & Photography",
    description:
      "All photographs and promotional materials are copyrighted. Commercial use is strictly prohibited.",
  },
  {
    photo: "/images/zoiko-intellectual-property/documentation-design-photo.jpg",
    alt: "Hands reviewing app design mockups on phones and paper",
    title: "Documentation & Design",
    description:
      "Technical documentation, design assets, and UI components are proprietary and protected.",
  },
];

const mobileCards = [
  {
    emoji: "🌐",
    title: "Website & App Content",
    description:
      "All website and application content is owned by Zoiko Rides Inc. Reproduction requires explicit written permission.",
  },
  {
    emoji: "📸",
    title: "Media & Photography",
    description:
      "All photographs and promotional materials are copyrighted. Commercial use is strictly prohibited.",
  },
  {
    emoji: "📚",
    title: "Documentation & Design",
    description:
      "Technical documentation, design assets, and UI components are proprietary and protected.",
  },
  {
    emoji: "📝",
    title: "Text & Copy",
    description:
      "All written content, including marketing copy and descriptions, is protected intellectual property.",
  },
];

export default function CopyrightContentRightsSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile heading (lg:hidden) */}
        <div className="flex w-full flex-col items-start gap-2 text-left lg:hidden">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 2
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Copyright &amp;
            <br />
            Content Rights
          </h2>
          <p className="pt-1 font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Clear ownership and usage rights for all Zoiko Rides content and
            digital assets.
          </p>
        </div>

        {/* Desktop heading (hidden below lg) */}
        <div className="hidden flex-col items-center gap-2 text-center lg:flex">
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[34px] text-[#1a1a1a] lg:text-[40px] lg:leading-[48px]">
            Copyright &amp; Content Rights
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666] lg:text-[17.6px] lg:leading-[28.16px]">
            Clear ownership and usage rights for all Zoiko Rides content and
            digital assets.
          </p>
        </div>

        {/* Mobile cards (lg:hidden) */}
        <div className="flex w-full flex-col gap-8 lg:hidden">
          {mobileCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-start gap-3 rounded-lg border-l-4 border-[#5b5ff5] bg-[#f9f9f9] p-8"
            >
              <h3 className="font-['Inter'] text-[17.6px] font-bold text-[#0e1e4c]">
                {card.emoji} {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop cards (hidden below lg) */}
        <div className="hidden w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-start gap-3 rounded-lg bg-[#f9f9f9] p-8"
            >
              <div className="relative h-[139px] w-full overflow-hidden rounded-lg">
                <Image
                  src={card.photo}
                  alt={card.alt}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="pt-1 font-['Space_Grotesk'] text-[17.6px] font-bold text-[#0e1e4c]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
