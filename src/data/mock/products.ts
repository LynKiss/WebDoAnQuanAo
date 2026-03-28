import type { Product } from "@/types/catalog";

export const products: Product[] = [
  {
    id: "p-1",
    slug: "ao-polo-airflex",
    name: "Ao Polo AirFlex",
    summary: "Ao polo vai mat, dang gon, hop di lam va di choi.",
    category: "nam",
    collection: "daily-uniform",
    gender: "nam",
    price: 329000,
    compareAtPrice: 399000,
    description:
      "Dong polo de mac moi ngay voi chat lieu thoang, tay ao gon va form de phoi cung quan dai hoac short.",
    badges: [
      { label: "Ban chay", tone: "accent" },
      { label: "-18%", tone: "danger" }
    ],
    isBestSeller: true,
    isNewArrival: true,
    colors: ["Xanh den", "Kem", "Xam ghi"],
    sizes: ["S", "M", "L"],
    rating: 4.8,
    reviewCount: 214,
    images: [
      {
        id: "p-1-1",
        src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
        alt: "Ao polo AirFlex"
      }
    ],
    variants: [
      { id: "v-1", color: "Xanh den", size: "S", stock: 6 },
      { id: "v-2", color: "Kem", size: "M", stock: 8 },
      { id: "v-3", color: "Xam ghi", size: "L", stock: 3 }
    ]
  },
  {
    id: "p-2",
    slug: "ao-thun-compact-cotton",
    name: "Ao thun Compact Cotton",
    summary: "Item co ban de mua lai nhieu lan, mac de trong moi tinh huong.",
    category: "nam",
    collection: "daily-uniform",
    gender: "nam",
    price: 219000,
    description: "Ao thun vai day vua, mat tay, co boi gon va form regular de mac hang ngay.",
    badges: [{ label: "Mua nhieu", tone: "default" }],
    isBestSeller: true,
    colors: ["Trang", "Den", "Olive"],
    sizes: ["M", "L", "XL"],
    rating: 4.6,
    reviewCount: 368,
    images: [
      {
        id: "p-2-1",
        src: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
        alt: "Ao thun Compact Cotton"
      }
    ],
    variants: [
      { id: "v-4", color: "Trang", size: "M", stock: 10 },
      { id: "v-5", color: "Den", size: "L", stock: 7 }
    ]
  },
  {
    id: "p-3",
    slug: "quan-short-easy-6inch",
    name: "Quan short Easy 6inch",
    summary: "Quan short nhe, gon, de di chuyen, de phoi cung ao thun va polo.",
    category: "nam",
    collection: "summer-ease",
    gender: "nam",
    price: 289000,
    compareAtPrice: 339000,
    description:
      "Quan short chieu dai 6 inch, co gian nhe, can bang giua su gon gang va thoai mai cho mua nong.",
    badges: [{ label: "Hot week", tone: "accent" }],
    isNewArrival: true,
    colors: ["Be", "Xam dam"],
    sizes: ["XS", "S", "M"],
    rating: 4.7,
    reviewCount: 156,
    images: [
      {
        id: "p-3-1",
        src: "https://images.unsplash.com/photo-1506629905607-d405b7a2b6d6?auto=format&fit=crop&w=900&q=80",
        alt: "Quan short Easy 6inch"
      }
    ],
    variants: [
      { id: "v-6", color: "Be", size: "XS", stock: 5 },
      { id: "v-7", color: "Xam dam", size: "S", stock: 6 }
    ]
  },
  {
    id: "p-4",
    slug: "ao-khoac-light-shell",
    name: "Ao khoac Light Shell",
    summary: "Ao khoac gon nhe, tranh nang va hop di chuyen moi ngay.",
    category: "the-thao",
    collection: "move-better",
    gender: "unisex",
    price: 549000,
    description:
      "Ao khoac can gio nhe, de gap gon, hop cho chay bo som va di chuyen trong thanh pho.",
    badges: [{ label: "Moi", tone: "accent" }],
    isNewArrival: true,
    colors: ["Xanh navy", "Xam khoi"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 42,
    images: [
      {
        id: "p-4-1",
        src: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=80",
        alt: "Ao khoac Light Shell"
      }
    ],
    variants: [
      { id: "v-8", color: "Xanh navy", size: "M", stock: 9 },
      { id: "v-9", color: "Xam khoi", size: "L", stock: 4 }
    ]
  },
  {
    id: "p-5",
    slug: "legging-flex-rib",
    name: "Legging Flex Rib",
    summary: "Legging om gon, chat lieu mem, phu hop gym va di chuyen nhe.",
    category: "nu",
    collection: "soft-motion",
    gender: "nu",
    price: 359000,
    compareAtPrice: 419000,
    description:
      "Legging rib co do nen vua du, phoi de voi bra va khoac nhe, hop cho lich tap hoac di cafe.",
    badges: [
      { label: "Ban chay", tone: "accent" },
      { label: "-14%", tone: "danger" }
    ],
    isBestSeller: true,
    colors: ["Den", "Nau mocha"],
    sizes: ["S", "M", "L"],
    rating: 4.8,
    reviewCount: 122,
    images: [
      {
        id: "p-5-1",
        src: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=80",
        alt: "Legging Flex Rib"
      }
    ],
    variants: [
      { id: "v-10", color: "Den", size: "S", stock: 11 },
      { id: "v-11", color: "Nau mocha", size: "M", stock: 8 }
    ]
  },
  {
    id: "p-6",
    slug: "bra-motion-soft",
    name: "Bra Motion Soft",
    summary: "Bra vai mem, nang do vua du, hop cho yoga va di chuyen hang ngay.",
    category: "nu",
    collection: "soft-motion",
    gender: "nu",
    price: 269000,
    description:
      "Bra thong thoang, co lot nhe, toi uu cho nhung ngay uu tien thoai mai va de ket hop voi legging.",
    badges: [{ label: "Moi", tone: "accent" }],
    isNewArrival: true,
    colors: ["Kem sua", "Xanh reu"],
    sizes: ["S", "M", "L"],
    rating: 4.7,
    reviewCount: 57,
    images: [
      {
        id: "p-6-1",
        src: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
        alt: "Bra Motion Soft"
      }
    ],
    variants: [
      { id: "v-12", color: "Kem sua", size: "S", stock: 12 },
      { id: "v-13", color: "Xanh reu", size: "M", stock: 9 }
    ]
  },
  {
    id: "p-7",
    slug: "so-mi-oxford-mem",
    name: "So mi Oxford mem",
    summary: "So mi len form gon, phu hop di lam va gap go cuoi tuan.",
    category: "nam",
    collection: "daily-uniform",
    gender: "nam",
    price: 429000,
    description:
      "So mi Oxford vai mem, co do day vua, mac rieng hoac khoac ngoai deu hop, phu hop nhu cau mua do di lam.",
    badges: [{ label: "Office edit", tone: "default" }],
    colors: ["Trang sua", "Xanh troi nhat"],
    sizes: ["M", "L", "XL"],
    rating: 4.5,
    reviewCount: 88,
    images: [
      {
        id: "p-7-1",
        src: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=80",
        alt: "So mi Oxford mem"
      }
    ],
    variants: [
      { id: "v-14", color: "Trang sua", size: "M", stock: 6 },
      { id: "v-15", color: "Xanh troi nhat", size: "L", stock: 5 }
    ]
  },
  {
    id: "p-8",
    slug: "jogger-tech-commute",
    name: "Jogger Tech Commute",
    summary: "Quan jogger gon gon, de di lam, di chuyen va mac cuoi tuan.",
    category: "the-thao",
    collection: "move-better",
    gender: "unisex",
    price: 459000,
    compareAtPrice: 529000,
    description:
      "Dong jogger co gian nhe, dap ung nhu cau mac gon va van de chiu trong lich di chuyen day.",
    badges: [{ label: "Uu dai", tone: "danger" }],
    isBestSeller: true,
    colors: ["Den", "Xam ghi"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 143,
    images: [
      {
        id: "p-8-1",
        src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
        alt: "Jogger Tech Commute"
      }
    ],
    variants: [
      { id: "v-16", color: "Den", size: "M", stock: 13 },
      { id: "v-17", color: "Xam ghi", size: "L", stock: 10 }
    ]
  }
];
