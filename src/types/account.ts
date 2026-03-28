export type User = {
  id: string;
  fullName: string;
  email: string;
  memberSince: string;
  phone: string;
  tier: string;
  rewardPoints: number;
};

export type Address = {
  id: string;
  label: string;
  line1: string;
  city: string;
  country: string;
  phone: string;
  isDefault?: boolean;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "processing" | "shipped" | "delivered";
  total: number;
  itemCount: number;
};
