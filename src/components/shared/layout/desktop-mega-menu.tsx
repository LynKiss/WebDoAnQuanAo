import Link from "next/link";

import type { NavigationGroup } from "@/types/navigation";

type DesktopMegaMenuProps = {
  groups: NavigationGroup[];
};

export function DesktopMegaMenu({ groups }: DesktopMegaMenuProps) {
  return (
    <nav aria-label="Danh muc chinh" className="hidden xl:block">
      <ul className="flex items-center gap-2">
        {groups.map((group) => (
          <li key={group.label} className="group relative">
            <Link
              href={group.href}
              className="focus-ring inline-flex items-center rounded-full px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted hover:text-primary"
            >
              {group.label}
            </Link>

            <div className="invisible absolute left-0 top-full z-50 w-[880px] translate-y-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="grid grid-cols-[280px_1fr] gap-6 rounded-[28px] border border-border bg-surface p-6 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
                <div className="rounded-[24px] bg-primary p-6 text-primary-foreground">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
                    {group.featured.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight">
                    {group.featured.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-primary-foreground/80">
                    {group.featured.description}
                  </p>
                  <Link
                    href={group.featured.href}
                    className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary"
                  >
                    {group.featured.ctaLabel}
                  </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {group.sections.map((section) => (
                    <div key={section.title} className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {section.title}
                      </h3>
                      <ul className="space-y-3">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2 text-sm text-foreground transition hover:bg-muted hover:text-primary"
                            >
                              <span>{link.label}</span>
                              {link.badge ? (
                                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                                  {link.badge}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
}
