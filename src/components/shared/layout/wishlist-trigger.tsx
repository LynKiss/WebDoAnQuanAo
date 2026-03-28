import Link from "next/link";

export function WishlistTrigger() {
  return (
    <Link
      href="/wishlist"
      className="focus-ring hidden rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline-flex"
    >
      Yeu thich
    </Link>
  );
}
