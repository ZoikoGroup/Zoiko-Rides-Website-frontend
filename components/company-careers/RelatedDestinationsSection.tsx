import Link from "next/link";

interface Destination {
  title: string;
  description: string;
  href: string;
}

const destinations: Destination[] = [
  {
    title: "About Zoiko Rides",
    description:
      "Understand our mission, product vision, and the problem we're solving in mobility.",
    href: "/about-us",
  },
  {
    title: "Newsroom",
    description:
      "Read the latest news, announcements, and updates about Zoiko Rides.",
    href: "/newsroom",
  },
  {
    title: "Contact",
    description:
      "Have questions? Get in touch with our team for recruiting or other inquiries.",
    href: "/contact",
  },
];

export default function RelatedDestinationsSection() {
  return (
    <section className="w-full px-6 py-16 lg:px-[140px] lg:py-[84px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-8">
        <h2 className="font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
          Learn more about Zoiko Rides
        </h2>

        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Link
              key={destination.title}
              href={destination.href}
              className="flex flex-col items-start gap-4 rounded-2xl border border-[#111827] border-l-8 bg-gradient-to-br from-white to-[#f3f4f6] p-8 transition-shadow hover:shadow-md"
            >
              <h3 className="font-['Space_Grotesk'] text-[17.6px] font-semibold text-[#1f2937]">
                {destination.title}
              </h3>
              <p className="text-base leading-[25.6px] text-[#111827]">
                {destination.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
