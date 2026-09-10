import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { MegaMenu as MegaMenuData } from "./nav-data";

export function MegaMenu({
  menu,
  onClose,
}: {
  menu: MegaMenuData;
  onClose?: () => void;
}) {
  const HeaderIcon = menu.Icon;

  return (
    <div className="w-[min(92vw,1040px)] overflow-hidden rounded-3xl border border-brand-navy/10 bg-white shadow-2xl shadow-black/10">
      <div className="flex items-start gap-4 border-b border-brand-navy/10 px-8 py-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <HeaderIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-lg font-bold text-brand-navy">{menu.title}</p>
          <p className="mt-0.5 text-sm text-brand-navy/60">{menu.subtitle}</p>
        </div>
      </div>

      <div className="grid gap-10 p-8 lg:grid-cols-[1.8fr_1fr]">
        <div>
          <div className="grid gap-8 sm:grid-cols-2">
            {menu.columns.map((column) => (
              <div key={column.heading}>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  {column.heading}
                </p>
                <div className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={onClose}
                      className="group -mx-2 flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-brand-blue/5"
                    >
                      <link.Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy/40" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-brand-navy">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-brand-navy/50">
                          {link.description}
                        </span>
                      </span>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-brand-navy/20 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-blue" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {menu.footer && (
            <div className="mt-6 flex items-center gap-2 border-t border-brand-navy/10 pt-4 text-sm text-brand-navy/60">
              <span>{menu.footer.text}</span>
              <span aria-hidden>·</span>
              <Link
                href={menu.footer.linkHref}
                onClick={onClose}
                className="font-semibold text-brand-blue transition-colors hover:text-brand-navy"
              >
                {menu.footer.linkLabel}
              </Link>
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-surface-muted p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
            {menu.highlight.label}
          </p>
          <p className="mt-2 text-base font-bold text-brand-navy">{menu.highlight.heading}</p>
          <p className="mt-2 text-sm text-brand-navy/60">{menu.highlight.description}</p>

          <div className="relative mt-4 h-32 w-full overflow-hidden rounded-xl bg-brand-navy/5">
            <Image src={menu.highlight.image} alt="" fill className="object-cover" />
          </div>

          <Link
            href={menu.highlight.href}
            onClick={onClose}
            className="mt-4 block rounded-full bg-brand-blue py-2.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/30"
          >
            {menu.highlight.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
