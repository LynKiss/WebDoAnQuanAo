import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/price-display";
import type { Product } from "@/types/catalog";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];

  return (
    <article className="group surface-card overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block h-full">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : null}
          {product.badges?.length ? (
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <Badge key={badge.label} variant={badge.tone ?? "default"}>
                  {badge.label}
                </Badge>
              ))}
            </div>
          ) : null}
        </Link>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {product.collection}
            </p>
            {product.reviewCount ? (
              <p className="text-xs text-muted-foreground">
                {product.rating?.toFixed(1)} / {product.reviewCount} danh gia
              </p>
            ) : null}
          </div>
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="text-lg font-semibold leading-snug text-foreground">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm leading-6 text-muted-foreground">
            {product.summary}
          </p>
        </div>

        <PriceDisplay
          price={product.price}
          compareAtPrice={product.compareAtPrice}
        />

        <div className="flex flex-wrap gap-2">
          {product.colors.slice(0, 3).map((color) => (
            <span
              key={color}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {color}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href={`/products/${product.slug}`} className="flex-1">
            <Button fullWidth>Them nhanh</Button>
          </Link>
          <Link href="/wishlist" className="shrink-0">
            <Button variant="secondary" className="px-4">
              Luu
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
