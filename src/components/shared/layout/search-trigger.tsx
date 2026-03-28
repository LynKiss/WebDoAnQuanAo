import Link from "next/link";

export function SearchTrigger() {
  return (
    <Link
      href="/search"
      className="focus-ring hidden rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline-flex"
      aria-label="Mo trang tim kiem"
    >
      Tim kiem
    </Link>
  );
}
