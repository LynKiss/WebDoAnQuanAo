import Image from "next/image";
import Link from "next/link";

import { CampaignBannerCard } from "@/components/shared/campaign/campaign-banner-card";
import { Button } from "@/components/ui/button";
import type { CampaignBanner, HeroCampaign } from "@/types/home";

type HomeHeroProps = {
  hero: HeroCampaign;
  sideBanners: CampaignBanner[];
};

export function HomeHero({ hero, sideBanners }: HomeHeroProps) {
  return (
    <section className="container-shell grid gap-6 py-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-10">
      <div className="surface-card relative overflow-hidden bg-primary">
        <div className="grid gap-10 p-6 lg:grid-cols-[1fr_0.85fr] lg:p-8">
          <div className="relative z-10 space-y-7 text-primary-foreground">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary-foreground/70">
                {hero.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
                {hero.title}
              </h1>
              <p className="max-w-xl text-sm leading-7 text-primary-foreground/80 sm:text-base">
                {hero.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href={hero.primaryAction.href}>
                <Button className="bg-white text-primary hover:bg-white/90">
                  {hero.primaryAction.label}
                </Button>
              </Link>
              <Link href={hero.secondaryAction.href}>
                <Button
                  variant="secondary"
                  className="border-white/20 bg-white/10 text-primary-foreground hover:bg-white/15"
                >
                  {hero.secondaryAction.label}
                </Button>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {hero.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-[20px] border border-white/15 bg-white/10 px-4 py-3 text-sm"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {sideBanners.map((banner) => (
          <CampaignBannerCard key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  );
}
