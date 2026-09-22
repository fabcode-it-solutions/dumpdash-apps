import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { z } from "zod";

// Password regex patterns
const uppercaseRegex = /[A-Z]/;
const lowercaseRegex = /[a-z]/;
const numberRegex = /[0-9]/;
const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

export const signupSchema = z.object({
  fullName: z.string().min(2, LocalizedStrings.VALIDATE.NAME.MIN_LENGTH),

  email: z
    .string()
    .min(1, LocalizedStrings.VALIDATE.EMAIL.REQUIRED)
    .email(LocalizedStrings.VALIDATE.EMAIL.INVALID),

  password: z
    .string()
    .min(8, LocalizedStrings.VALIDATE.PASSWORD.MIN_LENGTH)
    .regex(uppercaseRegex, LocalizedStrings.VALIDATE.PASSWORD.UPPERCASE)
    .regex(lowercaseRegex, LocalizedStrings.VALIDATE.PASSWORD.LOWERCASE)
    .regex(numberRegex, LocalizedStrings.VALIDATE.PASSWORD.NUMBER)
    .regex(specialCharRegex, LocalizedStrings.VALIDATE.PASSWORD.SPECIAL_CHAR),

  phoneNumber: z
    .string()
    .min(1, LocalizedStrings.VALIDATE.PHONE.REQUIRED)
    .regex(/^\+?[1-9]\d{7,14}$/, LocalizedStrings.VALIDATE.PHONE.INVALID),
  // isAcceptedTerms: z.boolean().refine((value) => value === true, {
  //   message: LocalizedStrings.VALIDATE.TERMS_TEXT.REQUIRED,
  // }),
});

export const loginSchema = z.object({
  email: signupSchema.shape.email,
  password: signupSchema.shape.password,
  role: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  email: signupSchema.shape.email,
});

export const resetPasswordSchema = z
  .object({
    password: signupSchema.shape.password,
    confirmPassword: z
      .string()
      .min(1, LocalizedStrings.VALIDATE.CONFIRM_PASSWORD.REQUIRED),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: LocalizedStrings.VALIDATE.CONFIRM_PASSWORD.NOT_MATCH,
      });
    }
  });

export const verifyOtpSchema = z.object({
  otp: z.string().length(4, LocalizedStrings.VALIDATE.OTP.LENGTH),
});

// Types
export type SignupFormValues = z.infer<typeof signupSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
