import Image from "next/image";
import Link from "next/link";

import type { CampaignBanner } from "@/types/home";
import { cn } from "@/utils/cn";

type CampaignBannerCardProps = {
  banner: CampaignBanner;
  className?: string;
};

const toneClasses: Record<NonNullable<CampaignBanner["tone"]>, string> = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  neutral: "bg-surface text-foreground"
};

export function CampaignBannerCard({
  banner,
  className
}: CampaignBannerCardProps) {
  const tone = banner.tone ?? "neutral";

  return (
    <Link
      href={banner.href}
      className={cn(
        "group surface-card relative overflow-hidden",
        tone !== "neutral" && "border-transparent",
        className
      )}
    >
      <div className="grid gap-4 p-5">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[20px]">
          <Image
            src={banner.image.src}
            alt={banner.image.alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className={cn("rounded-[20px] p-5", toneClasses[tone])}>
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.22em]",
              tone === "neutral" ? "text-muted-foreground" : "opacity-70"
            )}
          >
            {banner.eyebrow}
          </p>
          <h3 className="mt-3 text-xl font-semibold leading-snug">{banner.title}</h3>
          <p
            className={cn(
              "mt-3 text-sm leading-6",
              tone === "neutral" ? "text-muted-foreground" : "opacity-80"
            )}
          >
            {banner.description}
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold">
            {banner.ctaLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
