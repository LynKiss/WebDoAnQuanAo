import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import type { QuickEntryItem } from "@/types/home";

type QuickEntrySectionProps = {
  items: QuickEntryItem[];
};

export function QuickEntrySection({ items }: QuickEntrySectionProps) {
  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <SectionHeading
        eyebrow="Loi di nhanh"
        title="Nhieu entry point de nguoi dung vao la mua duoc ngay."
        description="Danh muc lon, collection va nhu cau mua hang duoc dua len som de giam so buoc di tim san pham."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="surface-card group overflow-hidden"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
            <div className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                {item.badge ? (
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
