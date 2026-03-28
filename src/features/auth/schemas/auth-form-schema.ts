import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.string().email("Email khong hop le."),
  password: z.string().min(6, "Mat khau toi thieu 6 ky tu.")
});

export const registerFormSchema = z
  .object({
    fullName: z.string().min(2, "Vui long nhap ho ten."),
    email: z.string().email("Email khong hop le."),
    password: z.string().min(6, "Mat khau toi thieu 6 ky tu."),
    confirmPassword: z.string().min(6, "Vui long xac nhan mat khau.")
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mat khau xac nhan khong khop."
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email khong hop le.")
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;
export type RegisterFormValues = z.infer<typeof registerFormSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
