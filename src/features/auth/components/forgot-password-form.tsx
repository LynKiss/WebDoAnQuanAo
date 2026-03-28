"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues
} from "@/features/auth/schemas/auth-form-schema";
import { applyZodErrors } from "@/utils/zod-errors";

export function ForgotPasswordForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<ForgotPasswordFormValues>();

  const onSubmit = handleSubmit(async (values) => {
    const validationResult = forgotPasswordSchema.safeParse(values);

    if (!validationResult.success) {
      applyZodErrors(validationResult.error, setError);
      return;
    }

    setIsSubmitted(true);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold">Khoi phuc mat khau</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          Nhap email da dang ky, he thong se gui huong dan reset mat khau.
        </p>
      </div>

      <div className="space-y-2">
        <Input
          type="email"
          placeholder="Email"
          aria-label="Email khoi phuc mat khau"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
      </div>

      {isSubmitted ? (
        <div className="rounded-[20px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Da gui yeu cau reset mat khau o muc frontend.
        </div>
      ) : null}

      <Button type="submit" fullWidth disabled={isSubmitting}>
        Gui link reset
      </Button>

      <Link href="/login" className="block text-sm font-semibold text-primary">
        Quay lai dang nhap
      </Link>
    </form>
  );
}
