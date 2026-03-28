export const SORT_OPTIONS = [
  { label: "Pho bien", value: "featured" },
  { label: "Ban chay", value: "best-selling" },
  { label: "Moi nhat", value: "newest" },
  { label: "Gia tang dan", value: "price-asc" },
  { label: "Gia giam dan", value: "price-desc" }
] as const;

export const FILTER_GROUPS = [
  {
    id: "category",
    title: "Danh muc",
    options: [
      { label: "Nam", value: "nam" },
      { label: "Nu", value: "nu" },
      { label: "The thao", value: "the-thao" }
    ]
  },
  {
    id: "collection",
    title: "Bo suu tap",
    options: [
      { label: "Daily Uniform", value: "daily-uniform" },
      { label: "Summer Ease", value: "summer-ease" },
      { label: "Move Better", value: "move-better" },
      { label: "Soft Motion", value: "soft-motion" }
    ]
  },
  {
    id: "size",
    title: "Kich thuoc",
    options: [
      { label: "S", value: "S" },
      { label: "M", value: "M" },
      { label: "L", value: "L" },
      { label: "XL", value: "XL" }
    ]
  },
  {
    id: "color",
    title: "Mau sac",
    options: [
      { label: "Trang", value: "Trang" },
      { label: "Den", value: "Den" },
      { label: "Kem", value: "Kem" },
      { label: "Xam ghi", value: "Xam ghi" },
      { label: "Xanh navy", value: "Xanh navy" }
    ]
  },
  {
    id: "price",
    title: "Muc gia",
    options: [
      { label: "Duoi 300K", value: "under-300" },
      { label: "300K - 500K", value: "300-500" },
      { label: "Tren 500K", value: "over-500" }
    ]
  }
] as const;
