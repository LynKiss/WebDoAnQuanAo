import {
  campaignBanners,
  heroCampaign,
  quickEntryItems,
  supportCards,
  trustFeatures
} from "@/data/mock/site/home";

export async function getHomePageData() {
  return {
    heroCampaign,
    campaignBanners,
    quickEntryItems,
    trustFeatures,
    supportCards
  };
}
