import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-shell grid min-h-[60vh] place-items-center py-12">
      <div className="surface-card max-w-xl space-y-5 p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          404
        </p>
        <h1 className="font-display text-4xl font-semibold">
          Trang ban tim khong ton tai
        </h1>
        <p className="text-sm leading-7 text-muted-foreground">
          Co the lien ket da thay doi hoac san pham khong con duoc hien thi.
        </p>
        <Link href="/">
          <Button>Ve trang chu</Button>
        </Link>
      </div>
    </section>
  );
}
