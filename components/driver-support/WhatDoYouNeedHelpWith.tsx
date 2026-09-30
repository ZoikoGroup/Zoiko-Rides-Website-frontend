import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SupportCard {
  title: string;
  description: string;
  iconPath: string;
  href: string;
}

export default function WhatDoYouNeedHelpWith() {
  const cards: SupportCard[] = [
    {
      title: "Operations & driver app",
      description:
        "Questions about how drivers use the app, operations workflows, onboarding and day-to-day support.",
      iconPath: "/images/support/i1.png",
      href: "/driver-resource-drive-app",
    },
    {
      title: "Settlements & payouts",
      description:
        "Support for earnings statements, payout status, settlement timing, and financial reporting.",
      iconPath: "/images/support/i2.png",
      href: "/earnings-and-payments",
    },
    {
      title: "Integration & API",
      description:
        "Technical support for API integration, webhooks, sandbox testing, and development issues.",
      iconPath: "/images/support/i3.png",
      href: "/contact#message-form",
    },
    {
      title: "Reporting & analytics",
      description:
        "Questions about dashboards, reports, data exports, and understanding performance metrics.",
      iconPath: "/images/support/i4.png",
      href: "/contact#message-form",
    },
    {
      title: "Compliance & requirements",
      description:
        "Support for licence verification, driver eligibility, vehicle requirements and policy compliance.",
      iconPath: "/images/support/i5.png",
      href: "/driver-requirements",
    },
    {
      title: "Account & administration",
      description:
        "Help with account setup, user management, permissions, and organization settings.",
      iconPath: "/images/support/i6.png",
      href: "/driver-resources-account",
    },
    {
      title: "Market & expansion",
      description:
        "Questions about launching in new markets, regulatory requirements, and expansion support.",
      iconPath: "/images/support/i7.png",
      href: "/locations",
    },
    {
      title: "Billing & contracts",
      description:
        "Support for invoicing, payment methods, contract questions, and billing inquiries.",
      iconPath: "/images/support/i8.png",
      href: "/payments",
    },
  ];

  return (
    <div id="support-topics" className="w-full bg-white py-16 px-4 md:px-8 lg:px-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-3 mx-auto">
          <h1 className="text-3xl font-['Space_Grotesk'] md:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight">
            What do you need help with?
          </h1>
          <p className="text-sm md:text-base text-neutral-600">
            Select a topic below to find the right support channel and get
            connected to the team that can help.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border border-neutral-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 relative flex items-center justify-center">
                  <Image
                    src={card.iconPath}
                    alt={card.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-900">
                    {card.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href={card.href}
                  className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group w-fit"
                >
                  <span>Get help</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
