import { Info } from "lucide-react";

export function RegulatoryCommercialRolesSection() {
  const roles = [
    {
      role: "Operator",
      desc: "The entity operating the service for this context.",
      status: "Pending source",
    },
    {
      role: "Agent / Principal",
      desc: "Whether Zoiko acts as agent or principal for a given booking.",
      status: "Pending source",
    },
    {
      role: "Merchant of Record",
      desc: "Who is legally responsible for the transaction.",
      status: "Pending source",
    },
    {
      role: "Invoice issuer",
      desc: "The confirmed legal entity issuing your receipt.",
      status: "Pending source",
    },
    {
      role: "Payer / Payee",
      desc: "Who pays and who receives funds in a transaction.",
      status: "Pending source",
    },
    {
      role: "Insurer",
      desc: "The insurance provider relevant to this context, if applicable.",
      status: "Pending source",
    },
    {
      role: "Reporter",
      desc: "The entity responsible for relevant regulatory reporting.",
      status: "Pending source",
    },
    {
      role: "Data controller / processor",
      desc: "Your data-protection role reference — see Privacy for detail.",
      status: "Pending source",
    },
  ];

  return (
    <section id="commercial-roles" className="w-full py-16 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-6">
        <div className="max-w-[760px] flex flex-col gap-3">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            Commercial &amp; legal roles
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Who holds each role
          </h2>
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
            Each role is independently sourced — we never infer one role from another.
          </p>
        </div>

        {/* Roles Table/Card */}
        <div className="w-full max-w-[820px] rounded-2xl border border-stone-200 overflow-hidden bg-white">
          {/* Table Header */}
          <div className="grid grid-cols-12 px-4 py-3 bg-stone-100 text-gray-500 text-xs font-bold font-['Inter'] uppercase tracking-tight">
            <div className="col-span-4 sm:col-span-3">Role</div>
            <div className="col-span-5 sm:col-span-6">Description</div>
            <div className="col-span-3 text-right sm:text-left">Status</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-stone-200">
            {roles.map((item) => (
              <div
                key={item.role}
                className="grid grid-cols-12 px-4 py-3.5 items-center gap-2"
              >
                <div className="col-span-4 sm:col-span-3 text-zinc-900 text-xs sm:text-sm font-semibold font-['Inter'] leading-5">
                  {item.role}
                </div>
                <div className="col-span-5 sm:col-span-6 text-gray-600 text-xs sm:text-sm font-normal font-['Inter'] leading-5">
                  {item.desc}
                </div>
                <div className="col-span-3 flex justify-end sm:justify-start">
                  <span className="px-2.5 py-1 bg-stone-200 text-gray-600 text-xs font-semibold font-['Inter'] rounded-full whitespace-nowrap">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="w-full max-w-[780px] px-5 py-4 bg-stone-100 rounded-2xl border border-stone-200 flex items-start gap-3.5">
          <Info className="size-4 text-gray-600 shrink-0 mt-0.5" />
          <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-5">
            A role confirmed for one market or product is never assumed to apply to another — each is shown only once independently approved.
          </p>
        </div>
      </div>
    </section>
  );
}
