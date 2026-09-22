import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().optional(),

  email: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val || val.length === 0) return true;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      },
      { message: "Invalid email address" },
    ),

  phone: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val || val.length === 0) return true; // allow empty
        return /^[0-9]{10}$/.test(val); // exactly 10 digits
      },
      { message: "Phone number must be exactly 10 digits" },
    ),

  vehicleType: z.string().optional(),

  licensePlate: z.string().optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});

export const addAddressSchema = z.object({
  label: z.string().nonempty("Address label is required"),

  addressLine1: z
    .string()
    .min(5, "Address Line 1 is too short")
    .max(200, "Address Line 1 cannot exceed 200 characters")
    .nonempty("Address Line 1 is required"),

  addressLine2: z.string().optional(),

  city: z
    .string()
    .min(2, "City name is too short")
    .max(50, "City name cannot exceed 50 characters")
    .nonempty("City is required"),

  state: z
    .string()
    .min(2, "State name is too short")
    .max(50, "State name cannot exceed 50 characters")
    .nonempty("State is required"),

  zipCode: z
    .string()
    .regex(/^\d{6}$/, "Zip code must be 6 digits")
    .nonempty("Zip code is required"),
});

export const updateAddressSchema = z.object({
  label: z.string().min(1, "Label is required"),
  addressLine1: z.string().min(3, "Address Line 1 is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().regex(/^\d{6}$/, "Zip Code must be 6 digits"),
});
