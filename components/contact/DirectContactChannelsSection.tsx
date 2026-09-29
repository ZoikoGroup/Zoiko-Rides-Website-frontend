"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageSquare, FileText, PhoneOff } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface ChannelCard {
  title: string;
  description: string;
  subnote: string;
  buttonText: string;
  buttonHref?: string;
  status: "Available" | "Limited" | "Unavailable";
  statusBg: string;
  statusText: string;
  dotBg: string;
  iconPath?: string;
  fallbackIcon: React.ReactNode;
  isDisabled?: boolean;
}

const channels: ChannelCard[] = [
  {
    title: "Chat with support",
    description:
      "Send a message through the app and continue the conversation there.",
    subnote: "Sign-in required · response time not guaranteed",
    buttonText: "Start chat",
    buttonHref: "/rider-support",
    status: "Available",
    statusBg: "bg-emerald-50",
    statusText: "text-green-800",
    dotBg: "bg-green-800",
    iconPath: "/images/contact/SVG (5).svg",
    fallbackIcon: <MessageSquare className="h-4 w-4 text-blue-600" />,
  },
  {
    title: "Contact form",
    description:
      "Send us a written request — the option this page routes to below.",
    subnote: "Currently handling higher than usual volume",
    buttonText: "Use this form",
    buttonHref: "#message-form",
    status: "Limited",
    statusBg: "bg-orange-50",
    statusText: "text-yellow-800",
    dotBg: "bg-yellow-800",
    iconPath: "/images/contact/SVG (6).svg",
    fallbackIcon: <FileText className="h-4 w-4 text-blue-600" />,
  },
  {
    title: "Phone support",
    description: "Not offered for your market or role right now.",
    subnote: "Check back, or use chat or the contact form",
    buttonText: "Not available",
    status: "Unavailable",
    statusBg: "bg-stone-200",
    statusText: "text-gray-600",
    dotBg: "bg-gray-500",
    iconPath: "/images/contact/SVG (7).svg",
    fallbackIcon: <PhoneOff className="h-4 w-4 text-gray-500" />,
    isDisabled: true,
  },
];

export default function DirectContactChannelsSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-start gap-4">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Contact channels
          </span>

          <div className="flex flex-col gap-2">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
              Reach us directly
            </h2>

            <p className="max-w-[650px] font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
              Channel availability reflects what&apos;s actually open right now
              — never a placeholder or an assumption.
            </p>
          </div>
        </div>

        {/* 3 Channels Grid */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {channels.map((channel, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex flex-col gap-4">
                {/* Top Row: Icon + Status Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-indigo-50">
                    {channel.iconPath ? (
                      <div className="relative h-4 w-4">
                        <Image
                          src={channel.iconPath}
                          alt={channel.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      channel.fallbackIcon
                    )}
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${channel.statusBg}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${channel.dotBg}`}
                    />

                    <span
                      className={`font-['Inter'] text-xs font-semibold ${channel.statusText}`}
                    >
                      {channel.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 pt-2">
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-zinc-900">
                    {channel.title}
                  </h3>

                  <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600">
                    {channel.description}
                  </p>

                  <p className="font-['Inter'] text-xs font-normal text-gray-500">
                    {channel.subnote}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                {channel.isDisabled ? (
                  <button
                    disabled
                    type="button"
                    className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-stone-200 bg-white px-5 py-2.5 font-['Inter'] text-sm font-semibold text-zinc-900 opacity-50"
                  >
                    {channel.buttonText}
                  </button>
                ) : (
                  <Link
                    href={channel.buttonHref || "#"}
                    className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-5 py-2.5 font-['Inter'] text-sm font-semibold text-zinc-900 shadow-xs transition-all duration-150 hover:border-zinc-300 hover:bg-stone-50 active:scale-95"
                  >
                    {channel.buttonText}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}