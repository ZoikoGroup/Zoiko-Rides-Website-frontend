import Link from "next/link";
import { MessageSquare, UserCheck, GitBranch, Clock, AlertTriangle } from "lucide-react";

export default function PolicyExceptionsSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Scenarios */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Exceptions &amp; Discrepancies
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1528] font-heading mt-2 mb-8">
              When a policy doesn’t fit
            </h2>

            <div className="divide-y divide-slate-100">
              {/* Scenario 1 */}
              <div className="py-5">
                <h3 className="text-lg font-bold font-heading text-[#0B1528] mb-1">
                  A one-off business need
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Use your organization’s exception or review process, if it has one configured.
                </p>
              </div>

              {/* Scenario 2 */}
              <div className="py-5">
                <h3 className="text-lg font-bold font-heading text-[#0B1528] mb-1">
                  Urgent travel
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  There’s no emergency bypass for approvals. If someone is in danger, use{" "}
                  <Link
                    href="/rider-safety"
                    className="text-[#2563EB] font-medium underline hover:text-blue-700"
                  >
                    safety help
                  </Link>
                  .
                </p>
              </div>

              {/* Scenario 3 */}
              <div className="py-5">
                <h3 className="text-lg font-bold font-heading text-[#0B1528] mb-1">
                  The policy looks wrong
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ask the policy owner or an admin to review it. Travelers can’t edit policies.
                </p>
              </div>

              {/* Scenario 4 */}
              <div className="py-5">
                <h3 className="text-lg font-bold font-heading text-[#0B1528] mb-1">
                  The approver is unavailable
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Follow your organization’s configured process.
                </p>
              </div>

              {/* Scenario 5 */}
              <div className="py-5">
                <h3 className="text-lg font-bold font-heading text-[#0B1528] mb-1">
                  Exceptions keep happening
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A sign the policy owner may want to review the rule.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Record Keeping Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#0B1528] rounded-3xl p-7 sm:p-9 text-white shadow-xl flex flex-col justify-between border border-blue-950">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Every decision keeps a record
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mt-2 mb-6">
                  What an approval record holds
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-100">The reason given</span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-100">Who approved it</span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                      <GitBranch className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-100">
                      Which policy version applied
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-100">
                      When each action happened
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-blue-900/60">
                <p className="text-xs text-slate-400 leading-relaxed">
                  Records are kept in your business account. They aren’t shown on public pages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
