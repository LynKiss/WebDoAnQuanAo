"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CheckoutFormValues } from "@/features/checkout/schemas/checkout-form-schema";
import { checkoutFormSchema } from "@/features/checkout/schemas/checkout-form-schema";
import { applyZodErrors } from "@/utils/zod-errors";

export function CheckoutForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      shippingMethod: "standard",
      paymentMethod: "cod"
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    const validationResult = checkoutFormSchema.safeParse(values);

    if (!validationResult.success) {
      applyZodErrors(validationResult.error, setError);
      return;
    }

    setIsSubmitted(true);
  });

  return (
    <form onSubmit={onSubmit} className="surface-card space-y-8 p-6">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold">Checkout</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Form da tach schema va UI rieng, san sang de noi backend va xu ly payment gateway sau nay.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Input placeholder="Ho" aria-label="Ho" autoComplete="family-name" {...register("lastName")} />
          {errors.lastName ? <p className="text-sm text-rose-600">{errors.lastName.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input placeholder="Ten" aria-label="Ten" autoComplete="given-name" {...register("firstName")} />
          {errors.firstName ? <p className="text-sm text-rose-600">{errors.firstName.message}</p> : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Input type="email" placeholder="Email" aria-label="Email giao hang" autoComplete="email" {...register("email")} />
          {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Input placeholder="So dien thoai" aria-label="So dien thoai" autoComplete="tel" {...register("phone")} />
          {errors.phone ? <p className="text-sm text-rose-600">{errors.phone.message}</p> : null}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Input placeholder="Dia chi giao hang" aria-label="Dia chi giao hang" autoComplete="street-address" {...register("addressLine1")} />
          {errors.addressLine1 ? <p className="text-sm text-rose-600">{errors.addressLine1.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input placeholder="Tinh/Thanh" aria-label="Tinh Thanh" autoComplete="address-level1" {...register("city")} />
          {errors.city ? <p className="text-sm text-rose-600">{errors.city.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input placeholder="Quan/Huyen" aria-label="Quan Huyen" autoComplete="address-level2" {...register("district")} />
          {errors.district ? <p className="text-sm text-rose-600">{errors.district.message}</p> : null}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Phuong thuc giao hang
          </legend>
          <label className="surface-card flex cursor-pointer items-start gap-3 p-4">
            <input type="radio" value="standard" {...register("shippingMethod")} />
            <span>
              <span className="block text-sm font-semibold">Giao tieu chuan</span>
              <span className="block text-sm text-muted-foreground">2-4 ngay lam viec</span>
            </span>
          </label>
          <label className="surface-card flex cursor-pointer items-start gap-3 p-4">
            <input type="radio" value="express" {...register("shippingMethod")} />
            <span>
              <span className="block text-sm font-semibold">Giao nhanh</span>
              <span className="block text-sm text-muted-foreground">Trong ngay tai noi thanh</span>
            </span>
          </label>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Phuong thuc thanh toan
          </legend>
          <label className="surface-card flex cursor-pointer items-start gap-3 p-4">
            <input type="radio" value="cod" {...register("paymentMethod")} />
            <span>
              <span className="block text-sm font-semibold">Thanh toan khi nhan hang</span>
              <span className="block text-sm text-muted-foreground">Lua chon de dung va pho bien</span>
            </span>
          </label>
          <label className="surface-card flex cursor-pointer items-start gap-3 p-4">
            <input type="radio" value="card" {...register("paymentMethod")} />
            <span>
              <span className="block text-sm font-semibold">The quoc te / ATM</span>
              <span className="block text-sm text-muted-foreground">San sang de noi cong thanh toan sau</span>
            </span>
          </label>
          <label className="surface-card flex cursor-pointer items-start gap-3 p-4">
            <input type="radio" value="transfer" {...register("paymentMethod")} />
            <span>
              <span className="block text-sm font-semibold">Chuyen khoan</span>
              <span className="block text-sm text-muted-foreground">Phu hop voi don B2B hoac chot nhanh</span>
            </span>
          </label>
        </fieldset>
      </div>

      <div className="space-y-2">
        <Input placeholder="Ma giam gia (neu co)" aria-label="Ma giam gia" {...register("promoCode")} />
      </div>

      {isSubmitted ? (
        <div className="rounded-[20px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          UI checkout da submit thanh cong. Buoc tiep theo co the noi API dat hang that.
        </div>
      ) : null}

      <Button type="submit" fullWidth disabled={isSubmitting}>
        Dat hang
      </Button>
    </form>
  );
}
