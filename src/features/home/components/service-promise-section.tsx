import { SectionHeading } from "@/components/ui/section-heading";
import type { TrustFeature } from "@/types/home";

type ServicePromiseSectionProps = {
  items: TrustFeature[];
};

export function ServicePromiseSection({
  items
}: ServicePromiseSectionProps) {
  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <SectionHeading
        eyebrow="Ly do de mua"
        title="Trust section du manh de ho tro conversion, nhung van gon va de scan."
        description="Phan nay khong chi de trinh bay thuong hieu ma de tra loi nhanh ba cau hoi: co de mua khong, co de doi tra khong, co dang tin khong."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.id} className="surface-card p-6">
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
