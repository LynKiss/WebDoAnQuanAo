import { Input } from "@/components/ui/input";

type SearchBarProps = {
  defaultValue?: string;
};

export function SearchBar({ defaultValue }: SearchBarProps) {
  return (
    <form action="/search" className="surface-card flex flex-col gap-4 p-5 sm:flex-row">
      <Input
        name="q"
        defaultValue={defaultValue}
        placeholder="Tim theo ten san pham, collection, nhu cau..."
        aria-label="Tu khoa tim kiem"
        className="flex-1"
      />
      <button
        type="submit"
        className="focus-ring inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
      >
        Tim kiem
      </button>
    </form>
  );
}
