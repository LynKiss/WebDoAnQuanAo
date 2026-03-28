"use client";

import { useState } from "react";

import { CartEmptyState } from "@/features/cart/components/cart-empty-state";
import { CartItemRow } from "@/features/cart/components/cart-item-row";
import { CartSummary } from "@/features/cart/components/cart-summary";
import type { ResolvedCartItem } from "@/types/catalog";

type CartPageViewProps = {
  items: ResolvedCartItem[];
};

export function CartPageView({ items }: CartPageViewProps) {
  const [cartState, setCartState] = useState(items);

  const handleQuantityChange = (itemId: string, quantity: number) => {
    setCartState((currentState) =>
      currentState.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemove = (itemId: string) => {
    setCartState((currentState) =>
      currentState.filter((item) => item.id !== itemId)
    );
  };

  if (cartState.length === 0) {
    return (
      <section className="container-shell py-12">
        <CartEmptyState />
      </section>
    );
  }

  return (
    <section className="container-shell grid gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div className="space-y-1">
          <h1 className="font-display text-4xl font-semibold">Gio hang cua ban</h1>
          <p className="text-sm text-muted-foreground">
            Cap nhat so luong, xoa san pham va xem tong don truoc khi sang checkout.
          </p>
        </div>
        <div className="space-y-4">
          {cartState.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemove}
            />
          ))}
        </div>
      </div>

      <CartSummary items={cartState} />
    </section>
  );
}
