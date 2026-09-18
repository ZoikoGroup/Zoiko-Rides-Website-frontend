import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const quickQuestions = [
  "What payment methods does Zoiko accept?",
  "How do I add a payment method?",
  "How do I change my default payment method?",
  "How do I remove a payment method?",
  "Why isn't my payment method working?",
];

export function PaymentMethods() {
  return (
    <section
      id="payment-methods"
      className="w-full bg-[#FAF9F7] py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Left column */}
        <ScrollReveal className="flex w-full max-w-[500px] flex-col items-start gap-5 pt-[2.5px]">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Payment methods
          </p>
          <h2 className="text-4xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk']">
            Payment methods, your way
          </h2>
          <p className="text-base font-normal leading-6 text-gray-600 font-['Inter']">
            Add a payment method once and use it for your rides. Update or
            change your preferred method whenever you need to.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2.5">
            <Link
              href="#support-form"
              className="rounded-[100px] bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] transition-colors hover:bg-blue-700"
            >
              Add payment method
            </Link>
            <Link
              href="#support-form"
              className="rounded-[100px] bg-white px-6 py-3.5 text-base font-semibold leading-6 text-zinc-900 font-['Inter'] outline outline-1 outline-offset-[-1px] outline-stone-200 transition-colors hover:bg-stone-50"
            >
              Manage payment methods
            </Link>
          </div>

          <div className="flex flex-col gap-2 pt-1.5 self-stretch">
            {quickQuestions.map((question) => (
              <Link
                key={question}
                href="#faq"
                className="group flex items-center gap-2 py-0.5 text-sm font-medium leading-6 text-zinc-900 font-['Inter'] transition-colors hover:text-blue-600"
              >
                <span className="text-zinc-900 group-hover:text-blue-600 transition-colors">→</span>
                <span>{question}</span>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Right column — wallet card */}
        <ScrollReveal
          delay={0.15}
          className="w-full max-w-[575px] rounded-3xl bg-white p-2 shadow-[0px_24px_48px_-24px_rgba(18,19,28,0.18)] outline outline-1 outline-offset-[-1px] outline-stone-200"
        >
          <div className="rounded-[20px]">
            {/* Header */}
            <div className="border-b border-stone-200 px-5 pb-3.5 pt-4">
              <p className="text-xs font-bold uppercase leading-5 tracking-wide text-gray-500 font-['Inter']">
                Payment methods
              </p>
            </div>

            {/* Visa row */}
            <div className="flex items-center gap-3.5 border-b border-stone-200 px-5 py-4">
              <div className="flex h-8 w-11 items-center justify-center rounded-md bg-[#1A1F71]">
                <span className="text-[11px] font-black italic tracking-tighter text-white font-['Inter']">
                  VISA
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-6 text-zinc-900 font-['Inter']">
                  Visa •••• 4821
                </span>
                <span className="text-xs font-normal leading-5 text-gray-500 font-['Inter']">
                  Expires 08/29
                </span>
              </div>
              <div className="flex min-w-14 flex-1 justify-end">
                <span className="rounded-[100px] bg-indigo-50 px-2.5 py-1 text-xs font-bold leading-4 text-blue-800 font-['Inter']">
                  Default
                </span>
              </div>
            </div>

            {/* Apple Pay row */}
            <div className="flex items-center gap-3.5 border-b border-stone-200 px-5 py-4">
              <div className="flex h-8 w-11 items-center justify-center rounded-md bg-black">
                <svg className="h-4 w-4 fill-white" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.7-7.85-12.01-14.43-5.77-8.8-10.23-18.7-13.38-29.7-3.15-11-4.73-21.78-4.73-32.33 0-14.7 3.65-26.69 10.95-35.97 7.3-9.27 16.5-14.03 27.6-14.28 4.6 0 9.8 1.25 15.6 3.75 5.8 2.5 9.7 3.78 11.7 3.84 1.7 0 5.7-1.34 12-4.02 6.3-2.68 11.7-3.9 16.2-3.66 12.3.8 22 5.17 29.1 13.11-10.7 6.47-15.9 15.4-15.6 26.8.3 9.1 3.8 16.7 10.5 22.8 6.7 6.1 14.6 9.6 23.7 10.5-2.2 6.5-4.9 12.7-8.1 18.6zM119.22 33.15c0-6.8 2.5-13.2 7.5-19.2 5-6 11.3-9.8 18.9-11.4.9 6.8-.9 13.3-5.4 19.5-4.5 6.2-11.5 10-21 11.1z" />
                </svg>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-6 text-zinc-900 font-['Inter']">
                  Apple Pay
                </span>
                <span className="text-xs font-normal leading-5 text-gray-500 font-['Inter']">
                  Linked to this device
                </span>
              </div>
            </div>

            {/* Google Pay row */}
            <div className="flex items-center gap-3.5 border-b border-stone-200 px-5 py-4">
              <div className="flex h-8 w-11 items-center justify-center rounded-md bg-white border border-stone-200 shadow-sm">
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                </svg>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold leading-6 text-zinc-900 font-['Inter']">
                  Google Pay
                </span>
                <span className="text-xs font-normal leading-5 text-gray-500 font-['Inter']">
                  Linked to this device
                </span>
              </div>
            </div>

            {/* Add row */}
            <Link
              href="#support-form"
              className="flex h-16 items-center gap-3.5 px-5 transition-colors hover:bg-stone-50 rounded-b-2xl"
            >
              <div className="flex h-8 w-11 items-center justify-center rounded-md outline outline-1 outline-offset-[-1px] outline-stone-200">
                <span className="text-base font-semibold leading-6 text-gray-500 font-['Inter']">
                  +
                </span>
              </div>
              <span className="text-sm font-semibold leading-6 text-blue-800 font-['Inter']">
                Add payment method
              </span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
