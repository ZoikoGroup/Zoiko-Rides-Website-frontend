"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ConnectionComparisonSection() {
  const tableData = [
    { feature: "Fleet", partners: "API federation integration", transport: "Direct API access and data", affiliates: "Referral links and tracked URLs" },
    { feature: "Drivers", partners: "Vehicles on your supply", transport: "Drivers on your supply", affiliates: "Drivers from our network" },
    { feature: "Vehicles", partners: "Fleet-owned vehicles", transport: "Driver-owned vehicles", affiliates: "Third-party vehicles" },
    { feature: "Licensing", partners: "Operator License", transport: "Driver License", affiliates: "Affiliate License" },
    { feature: "Settlement", partners: "Direct payout to fleet bank", transport: "Direct payout to driver", affiliates: "Commission payout" },
    { feature: "Support", partners: "Dedicated Account Manager", transport: "Standard Support", affiliates: "Affiliate Support" },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4 text-center">
            How we're more connected
          </h2>
          <p className="text-slate-600 mb-12 text-center max-w-2xl mx-auto">
            Compare our partnership models and see the benefits designed specifically for your business setup.
          </p>
        </ScrollReveal>

        <div className="overflow-x-auto rounded-2xl shadow-sm border border-slate-200 bg-white">
          <table className="w-full min-w-[800px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-6 font-bold w-1/4">Feature</th>
                <th className="p-6 font-bold w-1/4">Fleet Partners</th>
                <th className="p-6 font-bold w-1/4">Transport Partners</th>
                <th className="p-6 font-bold w-1/4">Affiliates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6 font-bold text-slate-900 bg-slate-50/50">{row.feature}</td>
                  <td className="p-6 text-slate-700">{row.partners}</td>
                  <td className="p-6 text-slate-700">{row.transport}</td>
                  <td className="p-6 text-slate-700">{row.affiliates}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
