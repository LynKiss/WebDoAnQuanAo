"use client";

import Link from "next/link";

import { QuantitySelector } from "@/components/ui/quantity-selector";
import type { ResolvedCartItem } from "@/types/catalog";
import { formatCurrency } from "@/utils/format";

type CartItemRowProps = {
  item: ResolvedCartItem;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
};

export function CartItemRow({
  item,
  onQuantityChange,
  onRemove
}: CartItemRowProps) {
  return (
    <article className="surface-card flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-3">
        <div className="space-y-1">
          <Link
            href={item.product ? `/products/${item.product.slug}` : "/products"}
            className="text-lg font-semibold text-foreground"
          >
            {item.product?.name ?? "San pham khong xac dinh"}
          </Link>
          <p className="text-sm text-muted-foreground">
            {item.variant
              ? `${item.variant.color} / ${item.variant.size}`
              : "Chua xac dinh bien the"}
          </p>
        </div>
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          {item.product?.summary}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <QuantitySelector
          value={item.quantity}
          onChange={(value) => onQuantityChange(item.id, value)}
        />
        <p className="min-w-[120px] text-right text-base font-semibold text-foreground">
          {formatCurrency((item.product?.price ?? 0) * item.quantity)}
        </p>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="focus-ring rounded-full px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
        >
          Xoa
        </button>
      </div>
    </article>
  );
}
