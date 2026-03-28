export type CatalogSearchParams = {
  category?: string;
  collection?: string;
  sort?: string;
  q?: string;
  size?: string;
  color?: string;
  price?: string;
  tag?: string;
  page?: string;
};

export type CatalogFilterValue = {
  label: string;
  value: string;
};

export type CatalogFilterGroup = {
  id: string;
  title: string;
  options: CatalogFilterValue[];
};

export type ProductListingResult = {
  products: import("./catalog").Product[];
  total: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
};
