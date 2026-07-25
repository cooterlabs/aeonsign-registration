import { z } from "zod";

export const registrationSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(60, "First name is too long."),
  lastName: z.string().trim().min(1, "Last name is required").max(60, "Last name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address.")
    .max(255, "Email is too long."),
  country: z.string().min(1, "Please select your country"),
  industry: z.string().min(1, "Please select your industry"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal(""))
    .refine((value) => !value || /^[+\d\s\-().]{6,}$/.test(value), "Enter a valid phone number"),
  timezone: z.string().min(1, "Please select your timezone"),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
