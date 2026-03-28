import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import type { SupportCard } from "@/types/home";

type SupportTrustSectionProps = {
  cards: SupportCard[];
};

export function SupportTrustSection({ cards }: SupportTrustSectionProps) {
  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <SectionHeading
        eyebrow="Ho tro & retention"
        title="Cuoi trang van tiep tuc dan nguoi dung vao cac hanh dong co gia tri."
        description="Thay vi ket thuc bang mot khoi mo ho, homepage ket lai bang support va retention points de tang kha nang quay lai."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <article key={card.id} className="surface-card p-6">
            <h3 className="text-xl font-semibold">{card.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {card.description}
            </p>
            <Link
              href={card.href}
              className="mt-6 inline-flex text-sm font-semibold uppercase tracking-[0.18em] text-primary"
            >
              {card.actionLabel}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
