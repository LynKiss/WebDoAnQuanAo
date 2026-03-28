import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "MAY01 | Thuong hieu thoi trang mac moi ngay",
    template: "%s | MAY01"
  },
  description:
    "Frontend ecommerce thoi trang duoc thiet ke theo huong mua hang nhanh, ro danh muc va de mo rong cho campaign.",
  openGraph: {
    title: "MAY01",
    description:
      "Storefront thoi trang Viet Nam hien dai, uu tien conversion, trust va kha nang scale.",
    type: "website",
    siteName: "MAY01"
  }
};
