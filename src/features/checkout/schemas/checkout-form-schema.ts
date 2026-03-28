import { z } from "zod";

export const checkoutFormSchema = z.object({
  firstName: z.string().min(2, "Vui long nhap ten."),
  lastName: z.string().min(2, "Vui long nhap ho."),
  email: z.string().email("Email khong hop le."),
  phone: z.string().min(9, "So dien thoai khong hop le."),
  addressLine1: z.string().min(5, "Vui long nhap dia chi giao hang."),
  city: z.string().min(2, "Vui long nhap tinh/thanh."),
  district: z.string().min(2, "Vui long nhap quan/huyen."),
  shippingMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["cod", "card", "transfer"]),
  promoCode: z.string().optional()
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
