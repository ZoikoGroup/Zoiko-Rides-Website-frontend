import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AVAILABILITY_LINKS = [
  {
    label: "Check current coverage",
    href: "/where-we-ride/coverage-area",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M5.05051 4.05036C6.36333 2.73754 8.14389 2 10.0005 2C11.8571 2 13.6377 2.73754 14.9505 4.05036C16.2633 5.36318 17.0009 7.14375 17.0009 9.00036C17.0009 10.857 16.2633 12.6375 14.9505 13.9504L10.0005 18.9004L5.05051 13.9504C4.40042 13.3003 3.88474 12.5286 3.53291 11.6793C3.18108 10.83 3 9.91967 3 9.00036C3 8.08104 3.18108 7.17073 3.53291 6.32141C3.88474 5.47208 4.40042 4.70038 5.05051 4.05036ZM10.0005 11.0004C10.5309 11.0004 11.0396 10.7896 11.4147 10.4146C11.7898 10.0395 12.0005 9.53079 12.0005 9.00036C12.0005 8.46992 11.7898 7.96122 11.4147 7.58614C11.0396 7.21107 10.5309 7.00036 10.0005 7.00036C9.47007 7.00036 8.96136 7.21107 8.58629 7.58614C8.21122 7.96122 8.0005 8.46992 8.0005 9.00036C8.0005 9.53079 8.21122 10.0395 8.58629 10.4146C8.96136 10.7896 9.47007 11.0004 10.0005 11.0004Z" fill="#2563EB"/>
      </svg>
    ),
  },
  {
    label: "Ride locally",
    href: "/where-we-ride/ride-locally",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16.5C8 16.8978 7.84196 17.2794 7.56066 17.5607C7.27936 17.842 6.89782 18 6.5 18C6.10218 18 5.72064 17.842 5.43934 17.5607C5.15804 17.2794 5 16.8978 5 16.5C5 16.1022 5.15804 15.7206 5.43934 15.4393C5.72064 15.158 6.10218 15 6.5 15C6.89782 15 7.27936 15.158 7.56066 15.4393C7.84196 15.7206 8 16.1022 8 16.5ZM15 16.5C15 16.8978 14.842 17.2794 14.5607 17.5607C14.2794 17.842 13.8978 18 13.5 18C13.1022 18 12.7206 17.842 12.4393 17.5607C12.158 17.2794 12 16.8978 12 16.5C12 16.1022 12.158 15.7206 12.4393 15.4393C12.7206 15.158 13.1022 15 13.5 15C13.8978 15 14.2794 15.158 14.5607 15.4393C14.842 15.7206 15 16.1022 15 16.5Z" fill="#2563EB"/>
        <path d="M3 4C2.73478 4 2.48043 4.10536 2.29289 4.29289C2.10536 4.48043 2 4.73478 2 5V15C2 15.2652 2.10536 15.5196 2.29289 15.7071C2.48043 15.8946 2.73478 16 3 16H4.05C4.16476 15.4349 4.47136 14.9268 4.91787 14.5618C5.36438 14.1969 5.92332 13.9975 6.5 13.9975C7.07668 13.9975 7.63562 14.1969 8.08213 14.5618C8.52864 14.9268 8.83524 15.4349 8.95 16H10C10.2652 16 10.5196 15.8946 10.7071 15.7071C10.8946 15.5196 11 15.2652 11 15V5C11 4.73478 10.8946 4.48043 10.7071 4.29289C10.5196 4.10536 10.2652 4 10 4H3ZM14 7C13.7348 7 13.4804 7.10536 13.2929 7.29289C13.1054 7.48043 13 7.73478 13 8V14.05C13.3217 13.9843 13.6533 13.9826 13.9757 14.045C14.2981 14.1074 14.605 14.2328 14.879 14.4139C15.1529 14.5949 15.3885 14.8282 15.5723 15.1004C15.756 15.3725 15.8844 15.6782 15.95 16H17C17.2652 16 17.5196 15.8946 17.7071 15.7071C17.8946 15.5196 18 15.2652 18 15V10C17.9999 9.73481 17.8946 9.48049 17.707 9.293L15.707 7.293C15.5195 7.10545 15.2652 7.00006 15 7H14Z" fill="#2563EB"/>
      </svg>
    ),
  },
  {
    label: "Drive locally",
    href: "/where-we-ride/drive-locally",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16.5C8 16.8978 7.84196 17.2794 7.56066 17.5607C7.27936 17.842 6.89782 18 6.5 18C6.10218 18 5.72064 17.842 5.43934 17.5607C5.15804 17.2794 5 16.8978 5 16.5C5 16.1022 5.15804 15.7206 5.43934 15.4393C5.72064 15.158 6.10218 15 6.5 15C6.89782 15 7.27936 15.158 7.56066 15.4393C7.84196 15.7206 8 16.1022 8 16.5ZM15 16.5C15 16.8978 14.842 17.2794 14.5607 17.5607C14.2794 17.842 13.8978 18 13.5 18C13.1022 18 12.7206 17.842 12.4393 17.5607C12.158 17.2794 12 16.8978 12 16.5C12 16.1022 12.158 15.7206 12.4393 15.4393C12.7206 15.158 13.1022 15 13.5 15C13.8978 15 14.2794 15.158 14.5607 15.4393C14.842 15.7206 15 16.1022 15 16.5Z" fill="#2563EB"/>
        <path d="M3 4C2.73478 4 2.48043 4.10536 2.29289 4.29289C2.10536 4.48043 2 4.73478 2 5V15C2 15.2652 2.10536 15.5196 2.29289 15.7071C2.48043 15.8946 2.73478 16 3 16H4.05C4.16476 15.4349 4.47136 14.9268 4.91787 14.5618C5.36438 14.1969 5.92332 13.9975 6.5 13.9975C7.07668 13.9975 7.63562 14.1969 8.08213 14.5618C8.52864 14.9268 8.83524 15.4349 8.95 16H10C10.2652 16 10.5196 15.8946 10.7071 15.7071C10.8946 15.5196 11 15.2652 11 15V5C11 4.73478 10.8946 4.48043 10.7071 4.29289C10.5196 4.10536 10.2652 4 10 4H3ZM14 7C13.7348 7 13.4804 7.10536 13.2929 7.29289C13.1054 7.48043 13 7.73478 13 8V14.05C13.3217 13.9843 13.6533 13.9826 13.9757 14.045C14.2981 14.1074 14.605 14.2328 14.879 14.4139C15.1529 14.5949 15.3885 14.8282 15.5723 15.1004C15.756 15.3725 15.8844 15.6782 15.95 16H17C17.2652 16 17.5196 15.8946 17.7071 15.7071C17.8946 15.5196 18 15.2652 18 15V10C17.9999 9.73481 17.8946 9.48049 17.707 9.293L15.707 7.293C15.5195 7.10545 15.2652 7.00006 15 7H14Z" fill="#2563EB"/>
      </svg>
    ),
  },
];

export function JoinWaitlistHero() {
  return (
    <section className="w-full bg-white px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Copy */}
        <ScrollReveal className="flex w-full flex-1 flex-col gap-6 pb-12">
          <div className="flex flex-col gap-6">
            <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-[1.15] text-gray-800 md:text-5xl md:leading-[55px]">
              Join the waitlist for
              <br />
              future availability.
            </h1>
            <p className="max-w-[520px] pt-2 font-['Inter'] text-base font-normal leading-7 text-gray-900">
              Tell us the area you are interested in and how we may contact you
              about relevant Zoiko Rides availability.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-['Inter'] text-base font-medium leading-6 text-gray-900">
              Before joining, check current availability:
            </p>
            {AVAILABILITY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group inline-flex items-center gap-2 font-['Inter'] text-base font-medium leading-6 text-blue-600 hover:text-blue-700"
              >
                <span className="flex size-5 shrink-0 items-center justify-center">
                  {link.icon}
                </span>
                <span className="group-hover:underline">{link.label}</span>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Right: Image panel */}
        <ScrollReveal
          delay={0.15}
          className="h-[500px] w-full flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/where-we-ride-airports/dd.png"
            alt="Zoiko Rides availability coming soon"
            className="size-full object-cover"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
