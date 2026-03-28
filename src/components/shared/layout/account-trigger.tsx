import Link from "next/link";

export function AccountTrigger() {
  return (
    <Link
      href="/account"
      className="focus-ring hidden rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline-flex"
    >
      Tai khoan
    </Link>
  );
}
