import { formatCurrency } from "@/utils/format";
import { getDiscountPercentage } from "@/utils/pricing";

type PriceDisplayProps = {
  price: number;
  compareAtPrice?: number;
};

export function PriceDisplay({
  price,
  compareAtPrice
}: PriceDisplayProps) {
  const discountPercentage = getDiscountPercentage(price, compareAtPrice);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-lg font-semibold text-foreground">
        {formatCurrency(price, "VND")}
      </span>
      {compareAtPrice ? (
        <span className="text-sm text-muted-foreground line-through">
          {formatCurrency(compareAtPrice, "VND")}
        </span>
      ) : null}
      {discountPercentage ? (
        <span className="text-sm font-semibold text-rose-600">
          -{discountPercentage}%
        </span>
      ) : null}
    </div>
  );
}
