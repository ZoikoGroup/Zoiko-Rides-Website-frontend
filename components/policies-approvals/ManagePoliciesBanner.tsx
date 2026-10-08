import Link from "next/link";
import Image from "next/image";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";

export default function ManagePoliciesBanner() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
          {/* Background image from public/images/policies-approvals */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/policies-approvals/Complementary - Section 18_ Final CTA (2).png"
              alt="Manage business policies background"
              fill
              className="object-cover object-center  mix-blend-luminosity"
              priority
            />
          </div>

          {/* Banner content */}
          <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-20 max-w-3xl mx-auto text-center flex flex-col items-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold backdrop-blur-md mb-6">
              <Lock className="w-3.5 h-3.5" />
              Sign-in required
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white font-heading leading-tight mb-4">
              Manage your organization’s policies
            </h2>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
              Create, change and approve policies in Ride policies &amp; authorization rules.
              Approvers review requests there too. Nothing on this page changes a policy.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              <Link
                href="/create-business-account"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-base transition-all shadow-lg hover:shadow-blue-500/25"
              >
                Open ride policies
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/create-business-account"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-transparent hover:bg-white/10 text-white font-bold text-base border-2 border-white transition-all"
              >
                Review pending approvals
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
