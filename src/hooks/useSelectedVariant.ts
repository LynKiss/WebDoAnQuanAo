"use client";

import { useMemo, useState } from "react";

import type { Product } from "@/types/catalog";

export function useSelectedVariant(product: Product) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");

  const selectedVariant = useMemo(() => {
    return (
      product.variants.find(
        (variant) =>
          variant.color === selectedColor && variant.size === selectedSize
      ) ?? null
    );
  }, [product.variants, selectedColor, selectedSize]);

  return {
    selectedColor,
    selectedSize,
    selectedVariant,
    setSelectedColor,
    setSelectedSize
  };
}
