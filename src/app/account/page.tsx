import type { Metadata } from "next";

import { AccountOverview } from "@/features/account/components/account-overview";
import { getAccountOverviewData } from "@/services/account.service";

export const metadata: Metadata = {
  title: "Tai khoan",
  description: "Tong quan tai khoan, don hang, dia chi va wishlist."
};

export default async function AccountPage() {
  const accountOverviewData = await getAccountOverviewData();

  return (
    <AccountOverview
      user={accountOverviewData.user}
      addresses={accountOverviewData.addresses}
      orders={accountOverviewData.orders}
      wishlistCount={accountOverviewData.wishlistCount}
    />
  );
}
