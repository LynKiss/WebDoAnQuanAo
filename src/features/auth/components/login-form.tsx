"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  loginFormSchema,
  type LoginFormValues
} from "@/features/auth/schemas/auth-form-schema";
import { applyZodErrors } from "@/utils/zod-errors";

export function LoginForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>();

  const onSubmit = handleSubmit(async (values) => {
    const validationResult = loginFormSchema.safeParse(values);

    if (!validationResult.success) {
      applyZodErrors(validationResult.error, setError);
      return;
    }

    setIsSubmitted(true);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold">Dang nhap</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Truy cap tai khoan de theo doi don hang, wishlist va dia chi da luu.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Input
            type="email"
            placeholder="Email"
            aria-label="Email dang nhap"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Input
            type="password"
            placeholder="Mat khau"
            aria-label="Mat khau dang nhap"
            autoComplete="current-password"
            {...register("password")}
          />
          {errors.password ? <p className="text-sm text-rose-600">{errors.password.message}</p> : null}
        </div>
      </div>

      {isSubmitted ? (
        <div className="rounded-[20px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Form dang nhap da submit thanh cong o muc frontend.
        </div>
      ) : null}

      <Button type="submit" fullWidth disabled={isSubmitting}>
        Dang nhap
      </Button>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <Link href="/forgot-password" className="hover:text-primary">
          Quen mat khau?
        </Link>
        <Link href="/register" className="hover:text-primary">
          Tao tai khoan
        </Link>
      </div>
    </form>
  );
}
