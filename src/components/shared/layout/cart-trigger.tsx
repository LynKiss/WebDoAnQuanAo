import Link from "next/link";

type CartTriggerProps = {
  count: number;
};

export function CartTrigger({ count }: CartTriggerProps) {
  return (
    <Link
      href="/cart"
      className="focus-ring inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/92"
    >
      Gio hang
      <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">{count}</span>
    </Link>
  );
}
