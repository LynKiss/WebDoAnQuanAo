import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/ui/section-heading";
import { SearchBar } from "@/features/search/components/search-bar";
import { SearchResults } from "@/features/search/components/search-results";
import { SearchSuggestions } from "@/features/search/components/search-suggestions";
import type { Product } from "@/types/catalog";

type SearchPageViewProps = {
  keyword?: string;
  products: Product[];
  suggestions: string[];
};

export function SearchPageView({
  keyword,
  products,
  suggestions
}: SearchPageViewProps) {
  return (
    <section className="container-shell space-y-8 py-10 lg:py-12">
      <div className="space-y-5">
        <Breadcrumb
          items={[
            { label: "Trang chu", href: "/" },
            { label: "Tim kiem" }
          ]}
        />
        <SectionHeading
          eyebrow="Search"
          title="Trang tim kiem tach rieng de de mo rong cho API search that sau nay."
          description="Truoc mat, du lieu van la mock nhung da duoc to chuc giong luong su dung cua ecommerce thuc te."
        />
      </div>

      <div className="grid gap-8 xl:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <SearchBar defaultValue={keyword} />
          <SearchSuggestions suggestions={suggestions} />
        </div>
        <SearchResults products={products} keyword={keyword} />
      </div>
    </section>
  );
}
