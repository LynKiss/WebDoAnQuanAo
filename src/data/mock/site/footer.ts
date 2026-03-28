import type {
  CompanyInfo,
  FooterLinkGroup,
  SocialLink,
  SupportContact
} from "@/types/footer";

export const supportContacts: SupportContact[] = [
  {
    label: "Hotline",
    value: "1900 6868",
    description: "Tư vấn mua hàng từ 8:30 đến 22:00 mỗi ngày.",
    href: "tel:19006868"
  },
  {
    label: "Email",
    value: "hello@may01.vn",
    description: "Hỗ trợ đơn hàng, đổi trả và thông tin sản phẩm.",
    href: "mailto:hello@may01.vn"
  },
  {
    label: "Chọn size",
    value: "Hướng dẫn size chuẩn",
    description: "Bảng size rõ ràng cho nam, nữ và dòng thể thao.",
    href: "/products"
  }
];

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Mua sắm",
    items: [
      { label: "Sản phẩm mới", href: "/products?sort=newest" },
      { label: "Bán chạy", href: "/products?sort=best-selling" },
      { label: "Bộ sưu tập", href: "/products?group=collections" },
      { label: "Wishlist", href: "/wishlist" }
    ]
  },
  {
    title: "Hỗ trợ",
    items: [
      { label: "FAQs", href: "/products" },
      { label: "Chính sách đổi trả", href: "/products" },
      { label: "Chính sách giao hàng", href: "/products" },
      { label: "Hướng dẫn chọn size", href: "/products" }
    ]
  },
  {
    title: "Thương hiệu",
    items: [
      { label: "Về MAY01", href: "/products" },
      { label: "Câu chuyện thương hiệu", href: "/products" },
      { label: "Tuyển dụng", href: "/products" },
      { label: "Liên hệ doanh nghiệp", href: "/products" }
    ]
  }
];

export const footerSocialLinks: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "TikTok", href: "https://www.tiktok.com" },
  { label: "Zalo", href: "https://zalo.me" }
];

export const companyInfo: CompanyInfo = {
  companyName: "CONG TY TNHH MAY01 VIET NAM",
  registration: "MST 0312345678, cap ngay 15/03/2022 tai TP. Ho Chi Minh.",
  addresses: [
    "Showroom: 58 Nguyen Trai, Quan 1, TP. Ho Chi Minh",
    "Van phong van hanh: 12 Le Quang Dinh, Binh Thanh, TP. Ho Chi Minh",
    "Kho fulfillment: KCN Vinh Loc, Binh Tan, TP. Ho Chi Minh"
  ]
};
