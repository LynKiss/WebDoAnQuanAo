import type { PropsWithChildren } from "react";

export function AuthShell({ children }: PropsWithChildren) {
  return (
    <section className="container-shell grid min-h-[calc(100vh-180px)] gap-8 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="surface-card bg-primary p-8 text-primary-foreground sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
          Tai khoan khach hang
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-tight">
          Giu thong tin don hang, dia chi va wishlist trong cung mot noi.
        </h2>
        <div className="mt-8 grid gap-3">
          {[
            "Theo doi trang thai don hang de dang",
            "Luu dia chi giao hang va thong tin lien he",
            "Quay lai mua nhanh tu wishlist va san pham da xem"
          ].map((item) => (
            <div
              key={item}
              className="rounded-[20px] border border-white/15 bg-white/10 px-4 py-3 text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="surface-card w-full max-w-xl p-8 sm:p-10">{children}</div>
    </section>
  );
}
