"use client";

import Link from "next/link";

import type { NavigationGroup } from "@/types/navigation";
import { cn } from "@/utils/cn";

type MobileNavigationDrawerProps = {
  groups: NavigationGroup[];
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNavigationDrawer({
  groups,
  isOpen,
  onClose
}: MobileNavigationDrawerProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 xl:hidden",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0 bg-slate-950/45 transition",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
        aria-label="Dong menu"
      />

      <div
        className={cn(
          "absolute left-0 top-0 flex h-full w-full max-w-[380px] flex-col overflow-y-auto bg-surface p-5 shadow-2xl transition",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <p className="text-lg font-semibold">Danh muc mua hang</p>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
          >
            Dong
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {groups.map((group) => (
            <details
              key={group.label}
              className="rounded-[20px] border border-border bg-background px-4 py-3"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold">
                {group.label}
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {group.description}
              </p>
              <div className="mt-4 space-y-4">
                {group.sections.map((section) => (
                  <div key={section.title} className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {section.title}
                    </p>
                    <div className="space-y-1">
                      {section.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={onClose}
                          className="block rounded-2xl px-3 py-2 text-sm hover:bg-muted"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 grid gap-3">
          <Link href="/login" onClick={onClose} className="rounded-full border border-border px-4 py-3 text-center text-sm font-semibold">
            Dang nhap
          </Link>
          <Link href="/cart" onClick={onClose} className="rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">
            Xem gio hang
          </Link>
        </div>
      </div>
    </div>
  );
}
