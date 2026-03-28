import type {
  AnnouncementItem,
  NavigationGroup
} from "@/types/navigation";

export const announcementItems: AnnouncementItem[] = [
  {
    id: "ann-1",
    label: "Freeship đơn từ 399K"
  },
  {
    id: "ann-2",
    label: "Đổi trả trong 60 ngày",
    href: "/products"
  },
  {
    id: "ann-3",
    label: "Bộ sưu tập hè mới đã lên kệ",
    href: "/products?sort=newest"
  }
];

export const navigationGroups: NavigationGroup[] = [
  {
    label: "Nam",
    href: "/products?category=nam",
    description: "Tủ đồ hằng ngày, đi làm và vận động.",
    featured: {
      eyebrow: "Best seller",
      title: "Daily Uniform",
      description: "Áo polo, áo thun và quần short dễ mặc, tối ưu mua nhanh.",
      href: "/products?collection=daily-uniform",
      ctaLabel: "Xem bộ sưu tập"
    },
    sections: [
      {
        title: "Áo nam",
        links: [
          { label: "Áo thun", href: "/products?category=nam&group=ao-thun" },
          { label: "Áo polo", href: "/products?category=nam&group=ao-polo" },
          { label: "Áo sơ mi", href: "/products?category=nam&group=ao-so-mi" }
        ]
      },
      {
        title: "Quần nam",
        links: [
          { label: "Quần short", href: "/products?category=nam&group=short" },
          { label: "Quần dài", href: "/products?category=nam&group=quan-dai" },
          { label: "Jogger", href: "/products?category=nam&group=jogger" }
        ]
      },
      {
        title: "Theo nhu cầu",
        links: [
          { label: "Đi làm", href: "/products?tag=workwear" },
          { label: "Mặc hằng ngày", href: "/products?tag=daily" },
          { label: "Đi du lịch", href: "/products?tag=travel" }
        ]
      }
    ]
  },
  {
    label: "Nữ",
    href: "/products?category=nu",
    description: "Dễ mặc, linh hoạt, tối ưu tủ đồ hằng ngày.",
    featured: {
      eyebrow: "New season",
      title: "Soft Motion",
      description: "Croptop, bra và legging mới với bảng màu nhẹ, dễ phối.",
      href: "/products?collection=soft-motion",
      ctaLabel: "Khám phá ngay"
    },
    sections: [
      {
        title: "Áo nữ",
        links: [
          { label: "Áo thun", href: "/products?category=nu&group=ao-thun" },
          { label: "Bra", href: "/products?category=nu&group=bra" },
          { label: "Áo khoác nhẹ", href: "/products?category=nu&group=ao-khoac" }
        ]
      },
      {
        title: "Quần nữ",
        links: [
          { label: "Legging", href: "/products?category=nu&group=legging" },
          { label: "Shorts", href: "/products?category=nu&group=short" },
          { label: "Biker shorts", href: "/products?category=nu&group=biker" }
        ]
      },
      {
        title: "Theo hoạt động",
        links: [
          { label: "Đi làm", href: "/products?tag=women-office" },
          { label: "Tập luyện", href: "/products?tag=women-active" },
          { label: "Cuối tuần", href: "/products?tag=weekend" }
        ]
      }
    ]
  },
  {
    label: "Thể thao",
    href: "/products?category=the-thao",
    description: "Sản phẩm hiệu năng cho chạy bộ, gym, pickleball.",
    featured: {
      eyebrow: "Performance line",
      title: "Move Better",
      description: "Chất liệu khô nhanh, co giãn tốt, hợp vận động cường độ cao.",
      href: "/products?collection=move-better",
      ctaLabel: "Mua đồ thể thao"
    },
    sections: [
      {
        title: "Môn thể thao",
        links: [
          { label: "Chạy bộ", href: "/products?tag=running" },
          { label: "Gym", href: "/products?tag=gym" },
          { label: "Pickleball", href: "/products?tag=pickleball", badge: "Hot" }
        ]
      },
      {
        title: "Trang phục",
        links: [
          { label: "Áo thể thao", href: "/products?group=ao-the-thao" },
          { label: "Quần thể thao", href: "/products?group=quan-the-thao" },
          { label: "Áo khoác gió", href: "/products?group=outerwear" }
        ]
      },
      {
        title: "Phụ kiện",
        links: [
          { label: "Mũ", href: "/products?group=mu" },
          { label: "Tất", href: "/products?group=tat" },
          { label: "Bình nước", href: "/products?group=accessories" }
        ]
      }
    ]
  },
  {
    label: "Bộ sưu tập",
    href: "/products?group=collections",
    description: "Campaign theo mùa và các edit bán chạy.",
    featured: {
      eyebrow: "Campaign",
      title: "Summer Ease",
      description: "Tone màu nhẹ, đồ mặc mát và set đồ mua nhanh cho mùa nóng.",
      href: "/products?collection=summer-ease",
      ctaLabel: "Xem campaign"
    },
    sections: [
      {
        title: "Campaign",
        links: [
          { label: "Summer Ease", href: "/products?collection=summer-ease" },
          { label: "Daily Uniform", href: "/products?collection=daily-uniform" },
          { label: "Move Better", href: "/products?collection=move-better" }
        ]
      },
      {
        title: "Lối mua nhanh",
        links: [
          { label: "Mặc đi làm", href: "/products?tag=workwear" },
          { label: "Mặc cuối tuần", href: "/products?tag=weekend" },
          { label: "Quà tặng", href: "/products?tag=gift" }
        ]
      },
      {
        title: "Ưu đãi",
        links: [
          { label: "Giá tốt hôm nay", href: "/products?tag=sale" },
          { label: "Mới ra mắt", href: "/products?sort=newest" },
          { label: "Bán chạy", href: "/products?sort=best-selling" }
        ]
      }
    ]
  }
];
