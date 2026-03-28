import Link from "next/link";

import type { SupportContact } from "@/types/footer";

type FooterTopSupportProps = {
  contacts: SupportContact[];
};

export function FooterTopSupport({ contacts }: FooterTopSupportProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {contacts.map((contact) => (
        <Link
          key={contact.label}
          href={contact.href}
          className="surface-card p-5 transition hover:border-primary/15 hover:bg-primary/5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {contact.label}
          </p>
          <p className="mt-2 text-lg font-semibold text-foreground">{contact.value}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {contact.description}
          </p>
        </Link>
      ))}
    </div>
  );
}
