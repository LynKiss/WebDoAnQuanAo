import type { Address, Order, User } from "@/types/account";

export const currentUser: User = {
  id: "u-1",
  fullName: "Nguyen Ha An",
  email: "ha.an@example.com",
  memberSince: "March 2023",
  phone: "0909 123 456",
  tier: "Cool Member",
  rewardPoints: 1280
};

export const savedAddresses: Address[] = [
  {
    id: "a-1",
    label: "Nha rieng",
    line1: "58 Nguyen Trai, Phuong Ben Thanh",
    city: "Quan 1, TP. Ho Chi Minh",
    country: "Viet Nam",
    phone: "0909 123 456",
    isDefault: true
  },
  {
    id: "a-2",
    label: "Van phong",
    line1: "12 Le Quang Dinh, Phuong 14",
    city: "Binh Thanh, TP. Ho Chi Minh",
    country: "Viet Nam",
    phone: "0909 456 789"
  }
];

export const orders: Order[] = [
  {
    id: "ORD-1092",
    createdAt: "2026-03-08",
    status: "delivered",
    total: 418000,
    itemCount: 2
  },
  {
    id: "ORD-1038",
    createdAt: "2026-02-14",
    status: "shipped",
    total: 212000,
    itemCount: 1
  },
  {
    id: "ORD-0974",
    createdAt: "2026-01-25",
    status: "processing",
    total: 559000,
    itemCount: 3
  }
];
