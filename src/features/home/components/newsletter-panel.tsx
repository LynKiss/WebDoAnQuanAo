import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterPanel() {
  return (
    <section className="container-shell py-8 lg:py-10">
      <div className="surface-card grid gap-8 bg-primary p-6 text-primary-foreground lg:grid-cols-[1fr_0.9fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
            Newsletter
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            Nhan som campaign moi, san pham moi va uu dai theo mua.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-primary-foreground/80">
            Form dang ky duoc dat o cuoi trang de gom lead ma khong chan nhieu vao luong mua hang chinh.
          </p>
        </div>

        <div className="grid gap-3 self-end">
          <Input
            type="email"
            placeholder="Nhap email cua ban"
            aria-label="Email dang ky nhan tin"
            className="border-white/15 bg-white text-foreground"
          />
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Dang ky nhan tin
          </Button>
        </div>
      </div>
    </section>
  );
}
