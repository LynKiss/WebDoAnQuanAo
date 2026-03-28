"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  registerFormSchema,
  type RegisterFormValues
} from "@/features/auth/schemas/auth-form-schema";
import { applyZodErrors } from "@/utils/zod-errors";

export function RegisterForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<RegisterFormValues>();

  const onSubmit = handleSubmit(async (values) => {
    const validationResult = registerFormSchema.safeParse(values);

    if (!validationResult.success) {
      applyZodErrors(validationResult.error, setError);
      return;
    }

    setIsSubmitted(true);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold">Tao tai khoan</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Dang ky de luu wishlist, dia chi va quay lai mua nhanh hon o nhung lan sau.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Input
            placeholder="Ho va ten"
            aria-label="Ho va ten"
            autoComplete="name"
            {...register("fullName")}
          />
          {errors.fullName ? <p className="text-sm text-rose-600">{errors.fullName.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input
            type="email"
            placeholder="Email"
            aria-label="Email dang ky"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input
            type="password"
            placeholder="Mat khau"
            aria-label="Mat khau dang ky"
            autoComplete="new-password"
            {...register("password")}
          />
          {errors.password ? <p className="text-sm text-rose-600">{errors.password.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input
            type="password"
            placeholder="Xac nhan mat khau"
            aria-label="Xac nhan mat khau"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? <p className="text-sm text-rose-600">{errors.confirmPassword.message}</p> : null}
        </div>
      </div>

      {isSubmitted ? (
        <div className="rounded-[20px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Form dang ky da submit thanh cong o muc frontend.
        </div>
      ) : null}

      <Button type="submit" fullWidth disabled={isSubmitting}>
        Tao tai khoan
      </Button>

      <p className="text-sm text-muted-foreground">
        Da co tai khoan?{" "}
        <Link href="/login" className="font-semibold text-primary">
          Dang nhap ngay
        </Link>
      </p>
    </form>
  );
}
