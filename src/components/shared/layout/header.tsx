"use client";

import Link from "next/link";

import { SITE_NAME } from "@/constants/site";
import { cartItems } from "@/data/mock/cart";
import { navigationGroups } from "@/data/mock/site/navigation";
import { useDisclosure } from "@/hooks/useDisclosure";
import { AccountTrigger } from "@/components/shared/layout/account-trigger";
import { CartTrigger } from "@/components/shared/layout/cart-trigger";
import { DesktopMegaMenu } from "@/components/shared/layout/desktop-mega-menu";
import { MobileNavigationDrawer } from "@/components/shared/layout/mobile-navigation-drawer";
import { SearchTrigger } from "@/components/shared/layout/search-trigger";
import { WishlistTrigger } from "@/components/shared/layout/wishlist-trigger";

export function Header() {
  const mobileNavigation = useDisclosure();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/92 backdrop-blur">
        <div className="container-shell flex min-h-[78px] items-center justify-between gap-4">
          <div className="flex items-center gap-3 xl:hidden">
            <button
              type="button"
              onClick={mobileNavigation.open}
              className="focus-ring inline-flex rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground"
              aria-label="Mo menu"
            >
              Menu
            </button>
          </div>

          <Link href="/" className="shrink-0 font-display text-[30px] font-bold tracking-[0.08em] text-primary">
            {SITE_NAME}
          </Link>

          <DesktopMegaMenu groups={navigationGroups} />

          <div className="flex items-center gap-1 sm:gap-2">
            <SearchTrigger />
            <WishlistTrigger />
            <AccountTrigger />
            <CartTrigger count={cartItems.length} />
          </div>
        </div>
      </header>

      <MobileNavigationDrawer
        groups={navigationGroups}
        isOpen={mobileNavigation.isOpen}
        onClose={mobileNavigation.close}
      />
    </>
  );
}
