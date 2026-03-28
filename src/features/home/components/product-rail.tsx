import Link from "next/link";

import { ProductCard } from "@/components/shared/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types/catalog";

type ProductRailProps = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
  products: Product[];
};

export function ProductRail({
  eyebrow,
  title,
  description,
  href,
  actionLabel,
  products
}: ProductRailProps) {
  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Link
          href={href}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-primary"
        >
          {actionLabel}
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
