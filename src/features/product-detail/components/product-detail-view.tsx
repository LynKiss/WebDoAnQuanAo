"use client";

import Image from "next/image";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/price-display";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { useSelectedVariant } from "@/hooks/useSelectedVariant";
import type { Product } from "@/types/catalog";

type ProductDetailViewProps = {
  product: Product;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const {
    selectedColor,
    selectedSize,
    selectedVariant,
    setSelectedColor,
    setSelectedSize
  } = useSelectedVariant(product);
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="container-shell space-y-8 py-10 lg:py-12">
      <Breadcrumb
        items={[
          { label: "Trang chu", href: "/" },
          { label: "San pham", href: "/products" },
          { label: product.name }
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
        <div className="surface-card p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src={product.images[0]?.src ?? ""}
              alt={product.images[0]?.alt ?? product.name}
              width={900}
              height={1125}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {product.badges?.map((badge) => (
                <Badge key={badge.label} variant={badge.tone ?? "default"}>
                  {badge.label}
                </Badge>
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              {product.collection}
            </p>
            <h1 className="font-display text-4xl font-semibold sm:text-5xl">
              {product.name}
            </h1>
            <p className="text-base text-muted-foreground">{product.summary}</p>
            <PriceDisplay
              price={product.price}
              compareAtPrice={product.compareAtPrice}
            />
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              {product.description}
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="surface-card p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Danh gia
                </p>
                <p className="mt-2 text-lg font-semibold">
                  {product.rating?.toFixed(1)} / {product.reviewCount} reviews
                </p>
              </div>
              <div className="surface-card p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Danh muc
                </p>
                <p className="mt-2 text-lg font-semibold">{product.category}</p>
              </div>
              <div className="surface-card p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Doi tra
                </p>
                <p className="mt-2 text-lg font-semibold">60 ngay</p>
              </div>
            </div>
          </div>

          <div className="surface-card space-y-6 p-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold">Mau sac</p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`focus-ring rounded-full border px-4 py-2 text-sm ${
                      selectedColor === color
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-surface"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold">Kich thuoc</p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`focus-ring rounded-full border px-4 py-2 text-sm ${
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-surface"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-muted px-4 py-4">
              <div>
                <p className="text-sm text-muted-foreground">Bien the da chon</p>
                <p className="font-semibold text-foreground">
                  {selectedVariant
                    ? `${selectedVariant.color} / ${selectedVariant.size}`
                    : "Tam het hang"}
                </p>
              </div>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>

            <div className="flex flex-wrap gap-4">
              <Button>Them vao gio</Button>
              <Button variant="secondary">Them vao yeu thich</Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="surface-card p-5">
              <h2 className="text-base font-semibold">Chat lieu</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Vai mem, de mac va uu tien cam giac de chiu trong moi ngay su dung.
              </p>
            </article>
            <article className="surface-card p-5">
              <h2 className="text-base font-semibold">Giao hang</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Giao nhanh noi thanh, freeship don du dieu kien va thong tin don hang ro rang.
              </p>
            </article>
            <article className="surface-card p-5">
              <h2 className="text-base font-semibold">Doi tra</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Ho tro doi size, doi mau trong 60 ngay neu san pham con dieu kien.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
