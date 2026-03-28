import { CampaignBannerCard } from "@/components/shared/campaign/campaign-banner-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CampaignBanner } from "@/types/home";

type PromotionStripProps = {
  banners: CampaignBanner[];
};

export function PromotionStrip({ banners }: PromotionStripProps) {
  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <SectionHeading
        eyebrow="Campaign & collection"
        title="Section promo duoc dat giua homepage de tiep tuc day nguoi dung vao danh muc."
        description="Cach to chuc nay hoc tu ecommerce thuc chien: campaign ngan gon, nhieu entry point, va CTA ro."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {banners.map((banner) => (
          <CampaignBannerCard key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  );
}
