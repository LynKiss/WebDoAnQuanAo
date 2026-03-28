import Link from "next/link";

type SearchSuggestionsProps = {
  suggestions: string[];
};

export function SearchSuggestions({
  suggestions
}: SearchSuggestionsProps) {
  return (
    <div className="surface-card p-5">
      <p className="text-sm font-semibold text-foreground">Tu khoa goi y</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <Link
            key={suggestion}
            href={`/search?q=${encodeURIComponent(suggestion)}`}
            className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-foreground"
          >
            {suggestion}
          </Link>
        ))}
      </div>
    </div>
  );
}
