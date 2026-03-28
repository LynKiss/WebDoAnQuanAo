import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  createHref: (page: number) => string;
};

export function Pagination({
  currentPage,
  totalPages,
  createHref
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <Link
          key={page}
          href={createHref(page)}
          className={`focus-ring inline-flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-semibold transition ${
            page === currentPage
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-foreground hover:bg-muted"
          }`}
        >
          {page}
        </Link>
      ))}
    </nav>
  );
}
