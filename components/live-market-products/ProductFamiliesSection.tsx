import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface ProductCard {
  id: string;
  name: string;
  description: string;
  image: string;
  tag?: string;
  specs: { label: string; value: string }[];
}

const PRODUCTS: ProductCard[] = [
  {
    id: "standard",
    name: "Standard",
    description: "An everyday ride for individuals and small groups.",
    image: "/images/live-market-products/Standard ride.png",
    specs: [
      { label: "Typical capacity", value: "Up to 4" },
      { label: "Luggage", value: "Standard" },
    ],
  },
  {
    id: "comfort",
    name: "Comfort",
    description: "Newer vehicles with extra legroom.",
    image: "/images/live-market-products/Comfort vehicle interior.png",
    specs: [
      { label: "Typical capacity", value: "Up to 4" },
      { label: "Luggage", value: "Standard" },
    ],
  },
  {
    id: "xl",
    name: "XL",
    description: "Extra room for groups or luggage.",
    image: "/images/live-market-products/image 10.png",
    tag: "Airport-relevant",
    specs: [
      { label: "Typical capacity", value: "Up to 6" },
      { label: "Luggage", value: "Extra space" },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    description: "A higher-end vehicle, where offered.",
    image: "/images/live-market-products/premium.png",
    specs: [
      { label: "Typical capacity", value: "Up to 4" },
      { label: "Luggage", value: "Standard" },
    ],
  },
  {
    id: "accessible",
    name: "Accessible",
    description: "Ramp/lift vehicles, requested in advance.",
    image: "/images/live-market-products/image 11.png",
    tag: "Accessibility-relevant",
    specs: [
      { label: "Typical capacity", value: "Up to 4" },
      { label: "Ramp / lift", value: "Where enabled" },
    ],
  },
  {
    id: "scheduled",
    name: "Scheduled / recurring",
    description: "Planned travel, where supported.",
    image: "/images/live-market-products/scheduled.png",
    tag: "Schedule-relevant",
    specs: [
      { label: "Typical capacity", value: "Varies by product" },
      { label: "Booking window", value: "Ahead of pickup" },
    ],
  },
];

export function ProductFamiliesSection() {
  return (
    <section className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2 pb-10">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-500">
            ENABLED FOR THIS MARKET
          </span>
          <h2 className="font-heading text-3xl font-bold text-zinc-900 sm:text-4xl">
            Ride product families
          </h2>
          <p className="max-w-2xl font-sans text-base text-zinc-600">
            Same governed fact order on every card — product, positioning,
            capability facts, then Compare.
          </p>
        </ScrollReveal>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <ScrollReveal
              key={product.id}
              delay={index * 0.08}
              className="flex h-full flex-col overflow-hidden rounded-[20px] bg-white outline outline-1 outline-stone-200 transition duration-200 hover:shadow-md"
            >
              {/* Product Image */}
              <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-heading text-base font-bold text-zinc-900">
                    {product.name}
                  </h3>

                  <p className="mt-1 min-h-[40px] font-sans text-xs leading-5 text-zinc-600">
                    {product.description}
                  </p>

                  {/* Optional Tag */}
                  <div className="h-7 my-1 flex items-center">
                    {product.tag ? (
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 font-heading text-xs font-semibold text-blue-600">
                        {product.tag}
                      </span>
                    ) : null}
                  </div>

                  {/* Specs Table */}
                  <div className="mt-2 divide-y divide-stone-200 border-t border-b border-stone-200">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between py-2 text-xs"
                      >
                        <span className="font-sans text-zinc-500">
                          {spec.label}
                        </span>
                        <span className="font-heading font-medium text-zinc-900">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Buttons */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  <a
                    href="#details-section"
                    className="w-1/3 rounded-full outline outline-1 outline-zinc-900 py-2.5 text-center font-sans text-xs font-bold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
                  >
                    Details
                  </a>
                  <Link
                    href="/compare-ride-options"
                    className="w-2/3 rounded-full bg-blue-600 py-2.5 text-center font-sans text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Compare for your trip
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
