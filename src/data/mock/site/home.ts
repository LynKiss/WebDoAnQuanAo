import type {
  CampaignBanner,
  HeroCampaign,
  QuickEntryItem,
  SupportCard,
  TrustFeature
} from "@/types/home";

export const heroCampaign: HeroCampaign = {
  eyebrow: "Campaign he 2026",
  title: "Mac gon, mua nhanh, len do de cho ca tuan.",
  description:
    "Storefront duoc to chuc theo logic campaign truoc, danh muc sau, giup nguoi dung vao la thay ngay loi di den san pham phu hop.",
  primaryAction: {
    label: "Mua bo suu tap moi",
    href: "/products?collection=summer-ease"
  },
  secondaryAction: {
    label: "Xem san pham ban chay",
    href: "/products?sort=best-selling"
  },
  image: {
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    alt: "Nguoi mau mac set do mua he toi gian"
  },
  highlights: [
    "Freeship don tu 399K",
    "Doi tra 60 ngay",
    "Co quick add ngay tren product card"
  ]
};

export const campaignBanners: CampaignBanner[] = [
  {
    id: "campaign-1",
    eyebrow: "Daily Uniform",
    title: "Set do di lam gon gang cho 5 ngay trong tuan.",
    description: "Ao polo, so mi va quan dai de phoi, ton it thoi gian chon do.",
    href: "/products?collection=daily-uniform",
    ctaLabel: "Xem set do",
    image: {
      src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
      alt: "Campaign Daily Uniform"
    },
    tone: "primary"
  },
  {
    id: "campaign-2",
    eyebrow: "Move Better",
    title: "Dong the thao kho nhanh cho lich tap kin tuan.",
    description: "Tap gym, chay bo hay di chuyen nhieu deu thoang va nhe.",
    href: "/products?collection=move-better",
    ctaLabel: "Mua do the thao",
    image: {
      src: "https://images.unsplash.com/photo-1506629905607-d405b7a2b6d6?auto=format&fit=crop&w=900&q=80",
      alt: "Campaign Move Better"
    },
    tone: "accent"
  },
  {
    id: "campaign-3",
    eyebrow: "Uu dai tuan nay",
    title: "Mua 2 giam them, uu tien cac SKU de ban chay.",
    description: "Tang toc conversion bang khu promo ngan gon, de scan tren mobile.",
    href: "/products?tag=sale",
    ctaLabel: "Xem uu dai",
    image: {
      src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
      alt: "Promo banner uu dai"
    },
    tone: "neutral"
  }
];

export const quickEntryItems: QuickEntryItem[] = [
  {
    id: "quick-1",
    title: "Do nam",
    description: "Ao thun, polo, quan short va so mi ban chay.",
    href: "/products?category=nam",
    badge: "Entry point manh",
    image: {
      src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
      alt: "Danh muc do nam"
    }
  },
  {
    id: "quick-2",
    title: "Do nu",
    description: "Croptop, bra, legging va cac item de mac moi ngay.",
    href: "/products?category=nu",
    image: {
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
      alt: "Danh muc do nu"
    }
  },
  {
    id: "quick-3",
    title: "The thao",
    description: "Pickleball, gym, running va cac dong chuyen dong.",
    href: "/products?category=the-thao",
    badge: "Hot",
    image: {
      src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
      alt: "Danh muc do the thao"
    }
  },
  {
    id: "quick-4",
    title: "Bo suu tap",
    description: "Cac campaign theo mua va cac set do mua nhanh.",
    href: "/products?group=collections",
    image: {
      src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
      alt: "Danh muc bo suu tap"
    }
  }
];

export const trustFeatures: TrustFeature[] = [
  {
    id: "trust-1",
    title: "Doi tra de dang",
    description: "Cho phep doi size va doi mau nhanh trong 60 ngay."
  },
  {
    id: "trust-2",
    title: "Thong tin san pham ro",
    description: "Chuyen mau, size, gia va uu dai duoc hien ro tren card."
  },
  {
    id: "trust-3",
    title: "Ho tro mua hang that",
    description: "Hotline, email, FAQ va size guide duoc dat o vi tri de tim."
  }
];

export const supportCards: SupportCard[] = [
  {
    id: "support-1",
    title: "Can tu van size?",
    description: "Bang size va huong dan do san giup chon nhanh hon.",
    actionLabel: "Xem size guide",
    href: "/products"
  },
  {
    id: "support-2",
    title: "Mua cho team hoac doanh nghiep",
    description: "Ho tro don so luong lon va set qua tang noi bo.",
    actionLabel: "Lien he B2B",
    href: "/products"
  },
  {
    id: "support-3",
    title: "Muon nhan uu dai som",
    description: "Dang ky email de nhan campaign moi, SKU moi va ma giam gia.",
    actionLabel: "Dang ky ngay",
    href: "/products"
  }
];
