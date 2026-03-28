import Link from "next/link";

import { announcementItems } from "@/data/mock/site/navigation";

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-primary text-primary-foreground">
      <div className="container-shell flex min-h-10 flex-wrap items-center justify-center gap-x-6 gap-y-2 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] sm:justify-between">
        {announcementItems.map((item) =>
          item.href ? (
            <Link key={item.id} href={item.href} className="opacity-90 hover:opacity-100">
              {item.label}
            </Link>
          ) : (
            <span key={item.id} className="opacity-90">
              {item.label}
            </span>
          )
        )}
      </div>
    </div>
  );
}
