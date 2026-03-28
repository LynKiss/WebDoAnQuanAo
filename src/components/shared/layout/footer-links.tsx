import Link from "next/link";

import type { FooterLinkGroup } from "@/types/footer";

type FooterLinksProps = {
  groups: FooterLinkGroup[];
};

export function FooterLinks({ groups }: FooterLinksProps) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {groups.map((group) => (
        <div key={group.title} className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {group.title}
          </h2>
          <ul className="space-y-3">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-foreground transition hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
