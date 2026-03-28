import Link from "next/link";

import type { SocialLink } from "@/types/footer";

type FooterBottomProps = {
  socialLinks: SocialLink[];
};

export function FooterBottom({ socialLinks }: FooterBottomProps) {
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
      <p>© 2026 MAY01. Thiet ke theo huong storefront thuong mai dien tu thuc chien.</p>
      <div className="flex flex-wrap items-center gap-4">
        {socialLinks.map((item) => (
          <Link key={item.label} href={item.href} className="transition hover:text-primary">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
