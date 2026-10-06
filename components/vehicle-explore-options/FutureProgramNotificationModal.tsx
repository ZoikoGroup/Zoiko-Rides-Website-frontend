"use client";

import React, { useState } from "react";
import { X, Bell, CheckCircle2 } from "lucide-react";

interface FutureProgramNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMarket?: string;
}

export function FutureProgramNotificationModal({
  isOpen,
  onClose,
  defaultMarket = "Seattle",
}: FutureProgramNotificationModalProps) {
  const [email, setEmail] = useState("");
  const [market, setMarket] = useState(defaultMarket);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-neutral-100 animate-scale-in">
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2457FF] flex items-center justify-center mb-5">
              <Bell className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-semibold font-heading text-neutral-900 leading-tight">
              Get notified of vehicle programs
            </h3>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed font-sans">
              We&apos;ll send one email if a new vehicle-access program, partner fleet, or rental pathway is published for your selected market.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5 font-sans">
                  Selected Market
                </label>
                <select
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-neutral-300 bg-neutral-50 text-neutral-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF]"
                >
                  <option value="Seattle">Seattle, United States</option>
                  <option value="Portland">Portland, United States</option>
                  <option value="Denver">Denver, United States</option>
                  <option value="Other">Other / Not Listed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5 font-sans">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="driver@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-neutral-300 text-neutral-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF]"
                />
              </div>

              <div className="p-3 bg-neutral-50 rounded-xl text-xs text-neutral-500 leading-relaxed font-sans">
                Only for this purpose. You can unsubscribe at any time. No specific launch dates or availability are guaranteed.
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-[#2457FF] hover:bg-blue-600 text-white rounded-full font-semibold text-sm transition-all shadow-md shadow-blue-500/20"
              >
                Set up my notification
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold font-heading text-neutral-900">
              Notification Set!
            </h3>
            <p className="mt-2 text-sm text-neutral-600 font-sans max-w-sm mx-auto leading-relaxed">
              We&apos;ve registered <span className="font-semibold text-neutral-900">{email}</span> for vehicle updates in <span className="font-semibold text-neutral-900">{market}</span>.
            </p>
            <button
              onClick={handleResetAndClose}
              className="mt-6 px-8 h-12 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full font-semibold text-sm transition-all"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
