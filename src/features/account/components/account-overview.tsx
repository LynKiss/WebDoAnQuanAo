import Link from "next/link";

import type { Address, Order, User } from "@/types/account";
import { formatCurrency } from "@/utils/format";

type AccountOverviewProps = {
  user: User;
  addresses: Address[];
  orders: Order[];
  wishlistCount: number;
};

export function AccountOverview({
  user,
  addresses,
  orders,
  wishlistCount
}: AccountOverviewProps) {
  return (
    <section className="container-shell grid gap-8 py-12 lg:grid-cols-[260px_1fr]">
      <aside className="surface-card space-y-6 p-6">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Tai khoan</p>
          <h1 className="text-2xl font-semibold">{user.fullName}</h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-sm text-muted-foreground">{user.phone}</p>
        </div>
        <div className="rounded-[20px] bg-primary px-4 py-4 text-primary-foreground">
          <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
            Thanh vien
          </p>
          <p className="mt-2 text-lg font-semibold">{user.tier}</p>
          <p className="mt-1 text-sm text-primary-foreground/80">
            {user.rewardPoints} diem tich luy
          </p>
        </div>
        <nav aria-label="Dieu huong tai khoan">
          <ul className="space-y-2 text-sm">
            {[
              "Tong quan",
              "Don hang",
              "Dia chi",
              "Wishlist",
              "Dang xuat"
            ].map((item) => (
              <li key={item} className="rounded-full px-3 py-2 font-medium text-foreground hover:bg-muted">
                {item}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="space-y-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="surface-card p-5">
            <p className="text-sm text-muted-foreground">Thanh vien tu</p>
            <p className="mt-2 text-lg font-semibold">{user.memberSince}</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-sm text-muted-foreground">So don da mua</p>
            <p className="mt-2 text-lg font-semibold">{orders.length} don</p>
          </div>
          <div className="surface-card p-5">
            <p className="text-sm text-muted-foreground">San pham da luu</p>
            <p className="mt-2 text-lg font-semibold">{wishlistCount} san pham</p>
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Lich su don hang</h2>
            <button
              type="button"
              className="focus-ring rounded-full border border-border px-4 py-2 text-sm font-semibold"
            >
              Xem tat ca
            </button>
          </div>
          <div className="mt-4 space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 last:border-b-0 last:pb-0"
              >
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-muted-foreground">{order.createdAt}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.itemCount} san pham
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(order.total)}</p>
                  <p className="text-sm capitalize text-muted-foreground">
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">So dia chi da luu</h2>
            <button
              type="button"
              className="focus-ring rounded-full border border-border px-4 py-2 text-sm font-semibold"
            >
              Them dia chi
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="rounded-[20px] border border-border bg-background px-4 py-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{address.label}</p>
                  {address.isDefault ? (
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Mac dinh
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-muted-foreground">
                  {address.line1}, {address.city}, {address.country}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{address.phone}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Wishlist shortcut</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Ban dang luu {wishlistCount} san pham. Co the quay lai wishlist de mua nhanh.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/wishlist"
              className="focus-ring inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Mo wishlist
            </Link>
            <button
              type="button"
              className="focus-ring inline-flex rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground"
            >
              Dang xuat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
