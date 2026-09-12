import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TAX_ITEMS = [
  {
    title: "Tax Documents Vary by Market",
    description:
      "Different jurisdictions have different requirements for tax reporting and documentation",
  },
  {
    title: "Record Keeping",
    description: "Keep records of all earnings and expenses for your tax reporting",
  },
  {
    title: "Download Statements After Sign In",
    description: "Access detailed earnings statements when you sign in to your driver account",
  },
  {
    title: "Local Reporting Requirements",
    description: "Consult local tax authorities about your specific reporting obligations",
  },
];

export function TaxesSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Tax Info */}
          <ScrollReveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
              Taxes &amp; Earnings Records
            </h2>
            <p className="mt-2 text-base font-normal font-sans text-brand-navy/60">
              Understanding your tax obligations as a driver.
            </p>

            <div className="mt-8 space-y-3.5">
              {TAX_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/80 bg-[#F7F8FC] p-4.5 transition-colors hover:border-brand-blue/30 hover:bg-white"
                >
                  <h3 className="text-base font-semibold font-heading text-brand-navy">{item.title}</h3>
                  <p className="mt-0.5 text-xs font-normal font-sans text-brand-navy/60">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-orange-200 bg-[#FFDEAD] p-4">
              <p className="text-xs font-normal font-sans text-[#804000]">
                Zoiko does not provide personal tax advice on this page. Consult a tax professional
                for your specific situation.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src="/images/earnings-and-payments/Background (13).png"
                alt="Taxes and earnings records"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
