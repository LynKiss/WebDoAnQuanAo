import { HomeHero } from "@/features/home/components/home-hero";
import { NewsletterPanel } from "@/features/home/components/newsletter-panel";
import { ProductRail } from "@/features/home/components/product-rail";
import { PromotionStrip } from "@/features/home/components/promotion-strip";
import { QuickEntrySection } from "@/features/home/components/quick-entry-section";
import { ServicePromiseSection } from "@/features/home/components/service-promise-section";
import { SupportTrustSection } from "@/features/home/components/support-trust-section";
import { getHomePageData } from "@/services/home.service";
import { getBestSellerProducts, getNewArrivalProducts } from "@/services/product.service";

export default async function HomePage() {
  const [homePageData, bestSellerProducts, newArrivalProducts] =
    await Promise.all([
      getHomePageData(),
      getBestSellerProducts(),
      getNewArrivalProducts()
    ]);

  return (
    <>
      <HomeHero
        hero={homePageData.heroCampaign}
        sideBanners={homePageData.campaignBanners.slice(0, 2)}
      />
      <QuickEntrySection items={homePageData.quickEntryItems} />
      <ProductRail
        eyebrow="Ban chay"
        title="Product rail uu tien cac SKU co ti le mua cao va de them nhanh vao gio."
        description="Card san pham duoc thiet ke ro gia, ro badge, ro quick action thay vi chi de trinh bay hinh anh."
        href="/products?sort=best-selling"
        actionLabel="Xem tat ca"
        products={bestSellerProducts}
      />
      <PromotionStrip banners={homePageData.campaignBanners} />
      <ProductRail
        eyebrow="Moi len ke"
        title="Them mot rai san pham moi de giu homepage co nhiet do cap nhat."
        description="Luot mua thuong khong chi di qua best seller ma con can duoc day sang cac SKU moi ra mat."
        href="/products?sort=newest"
        actionLabel="Xem san pham moi"
        products={newArrivalProducts}
      />
      <ServicePromiseSection items={homePageData.trustFeatures} />
      <SupportTrustSection cards={homePageData.supportCards} />
      <NewsletterPanel />
    </>
  );
}
