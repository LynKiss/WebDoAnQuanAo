import { currentUser, orders, savedAddresses } from "@/data/mock/account";
import { wishlistProductIds } from "@/data/mock/wishlist";

export async function getAccountOverviewData() {
  return {
    user: currentUser,
    addresses: savedAddresses,
    orders,
    wishlistCount: wishlistProductIds.length
  };
}
