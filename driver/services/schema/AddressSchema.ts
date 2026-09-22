import { z } from "zod";

/* ---------------- Address Form Schema ---------------- */
export const addressSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .nonempty("Name is required"),

  email: z
    .string()
    .email("Please enter a valid email")
    .nonempty("Email is required"),

  phone: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits")
    .nonempty("Phone number is required"),

  address: z
    .string()
    .min(5, "Address is too short")
    .max(200, "Address cannot exceed 200 characters")
    .nonempty("Address is required"),

  city: z
    .string()
    .min(2, "City name is too short")
    .max(50, "City name cannot exceed 50 characters")
    .nonempty("City is required"),

  zipCode: z
    .string()
    .regex(/^\d{6}$/, "Zip code must be 6 digits")
    .nonempty("Zip code is required"),
});

/* ---------------- TypeScript Type ---------------- */
export type AddressFormValues = z.infer<typeof addressSchema>;
