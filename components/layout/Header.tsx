"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "./nav-data";
import { MegaMenu } from "./MegaMenu";

const NAV_TEXT =
  "font-sans text-[15px] font-semibold leading-none tracking-normal text-[#12131c] transition-colors hover:text-brand-blue";

export function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close dropdowns and mobile menus whenever the user navigates to a new page
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenMenu(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  const activeItem = NAV_ITEMS.find((item) => item.label === openMenu && item.megaMenu);

  return (
    <>
      <div className="bg-[#12131C] px-4 py-3 text-center sm:px-6 lg:px-8">
        <p className="font-sans text-xs leading-snug text-white/85">
          Some ride options and scheduled pickups are temporarily limited in a few markets while
          local requirements are reviewed. Availability is shown before you confirm any trip.
        </p>
      </div>

      <header className="sticky top-0 z-50 border-b border-brand-navy/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" onClick={() => setOpenMenu(null)} className="flex items-center">
            <Image
              src="/logo.png"
              alt="Zoiko Rides"
              width={798}
              height={136}
              priority
              className="h-9 w-auto"
            />
          </Link>

          <nav
            className="relative hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setOpenMenu(null)}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenMenu(null)}
                onMouseEnter={() => item.megaMenu && setOpenMenu(item.label)}
                className={`group relative flex items-center gap-1 rounded-full px-4 py-2 ${NAV_TEXT}`}
              >
                {item.label}
                {item.megaMenu && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      openMenu === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
                <span className="pointer-events-none absolute inset-x-4 -bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-blue transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            ))}

            <AnimatePresence>
              {activeItem?.megaMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
                >
                  <MegaMenu
                    menu={activeItem.megaMenu}
                    onClose={() => setOpenMenu(null)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/ride-help"
              onClick={() => setOpenMenu(null)}
              className={`${NAV_TEXT} text-[#12131c]/70`}
            >
              Help
            </Link>
            <Link
              href="/sign-in"
              onClick={() => setOpenMenu(null)}
              className={`${NAV_TEXT} text-[#12131c]/70`}
            >
              Sign in
            </Link>
            <Link
              href="/get-a-ride"
              onClick={() => setOpenMenu(null)}
              className="rounded-full bg-brand-blue px-5 py-2.5 font-sans text-[15px] font-semibold leading-none text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40 active:translate-y-0"
            >
              Get a ride
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-full p-2 text-brand-navy lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-brand-navy/10 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-blue/5 ${NAV_TEXT}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-brand-navy/10" />
                <Link
                  href="/help-centre"
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-blue/5 ${NAV_TEXT} text-[#12131c]/70`}
                >
                  Help
                </Link>
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-blue/5 ${NAV_TEXT} text-[#12131c]/70`}
                >
                  Sign in
                </Link>
                <Link
                  href="/get-a-ride"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-full bg-brand-blue px-5 py-2.5 text-center text-[15px] font-semibold leading-none text-white"
                >
                  Get a ride
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
