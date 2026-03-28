"use client";

type QuantitySelectorProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
};

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange
}: QuantitySelectorProps) {
  const decrease = () => onChange(Math.max(min, value - 1));
  const increase = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center rounded-full border border-border bg-surface">
      <button
        type="button"
        onClick={decrease}
        className="focus-ring rounded-l-full px-4 py-2 text-sm font-semibold"
        aria-label="Giam so luong"
      >
        -
      </button>
      <span className="min-w-10 text-center text-sm font-semibold">{value}</span>
      <button
        type="button"
        onClick={increase}
        className="focus-ring rounded-r-full px-4 py-2 text-sm font-semibold"
        aria-label="Tang so luong"
      >
        +
      </button>
    </div>
  );
}
