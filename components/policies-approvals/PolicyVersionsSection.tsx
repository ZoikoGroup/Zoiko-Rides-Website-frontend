import { Info, ArrowRight } from "lucide-react";

interface VersionStage {
  title: string;
  description: string;
  badgeClass: string;
  cardClass: string;
  isCurrent?: boolean;
}

const STAGES: VersionStage[] = [
  {
    title: "Draft",
    description: "Being written. Doesn’t affect any bookings yet.",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-300",
    cardClass: "bg-white border-slate-200/90",
  },
  {
    title: "Approved",
    description: "Signed off and ready to take effect as configured.",
    badgeClass: "bg-blue-50 text-blue-700 border border-blue-200",
    cardClass: "bg-white border-slate-200/90",
  },
  {
    title: "Future-effective",
    description: "Approved, but not in use until its start date.",
    badgeClass: "bg-amber-50 text-amber-700 border border-amber-200",
    cardClass: "bg-white border-slate-200/90",
  },
  {
    title: "Current",
    description: "The version that applies to bookings now.",
    badgeClass: "bg-emerald-600 text-white font-semibold",
    cardClass: "bg-white border-emerald-500 ring-2 ring-emerald-600 shadow-lg relative",
    isCurrent: true,
  },
  {
    title: "Superseded",
    description: "Replaced. Kept for records, never shown as current.",
    badgeClass: "bg-slate-100 text-slate-400 line-through border border-slate-200",
    cardClass: "bg-white border-slate-200/90 opacity-90",
  },
];

export default function PolicyVersionsSection() {
  return (
    <section className="w-full bg-[#F8FAFC] py-16 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Lifecycle &amp; Validity
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1528] font-heading mt-2">
            Which version of a policy applies
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600">
            Policies change over time. Each version moves through these stages, and only one is
            current at a time.
          </p>
        </div>

        {/* 5 Stages Grid / Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STAGES.map((stage, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${stage.cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${stage.badgeClass}`}
                  >
                    {stage.title}
                  </span>
                  {stage.isCurrent && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {stage.description}
                </p>
              </div>

              {idx < STAGES.length - 1 && (
                <div className="hidden lg:flex items-center justify-end pt-4 text-slate-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Info callout */}
        <div className="mt-8 p-5 bg-white rounded-2xl border border-slate-200/90 flex items-start gap-3.5 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4" />
          </div>
          <p className="text-sm text-blue-600 leading-relaxed">
            To see which version applied to a specific booking, check the booking itself in your
            business account. Rolling back or replacing a policy happens only in ride policies.
          </p>
        </div>
      </div>
    </section>
  );
}
