import React from "react";
import { ArrowRight } from "lucide-react";

interface ResourceCardProps {
  title: string;
  description: string;
  linkText: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  linkText,
}) => (
  <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow border border-black/5">
    <div>
      <h3 className="text-xl font-bold text-gray-900 tracking-tight mb-3">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {description}
      </p>
    </div>
    <a
      href="#_"
      className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group w-fit"
    >
      <span>{linkText}</span>
      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
    </a>
  </div>
);

const PillButton: React.FC<{ label: string }> = ({ label }) => (
  <a
    href="#_"
    className="inline-flex items-center px-6 py-3 rounded-full border border-[#12131C] text-sm font-medium text-gray-900 hover:border-gray-900 transition-colors bg-white/50 backdrop-blur-sm"
  >
    {label}
  </a>
);

export default function WhereElseToGo() {
  const cards = [
    {
      title: "Driver support",
      description:
        "General, non-emergency driver help — never a replacement for Emergency/SOS.",
      linkText: "Open Driver support",
    },
    {
      title: "Help & support",
      description:
        "Global Help entry, with the emergency distinction preserved.",
      linkText: "Open Help",
    },
    {
      title: "Drive",
      description:
        "Back to the main Drive hub — requirements, vehicles and earnings.",
      linkText: "Open Drive",
    },
  ];

  const relatedLinks = [
    "Drive",
    "Driver requirements",
    "Rider support",
    "Locations",
  ];

  return (
    <section className="bg-[#F5F4F1] py-16 px-4 md:px-12 lg:px-20 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold tracking-wider text-gray-500 uppercase">
              RELATED DRIVER RESOURCES
            </span>
            <h2 className="text-3xl md:text-[32px] font-extrabold text-gray-900 tracking-tight">
              Where else to go
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card, index) => (
              <ResourceCard key={index} {...card} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-black/5 space-y-4">
          <span className="text-xs font-bold tracking-wider text-gray-500 uppercase">
            RELATED
          </span>
          <div className="flex flex-wrap gap-3">
            {relatedLinks.map((link, index) => (
              <PillButton key={index} label={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
