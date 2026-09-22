import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { z } from "zod";

// Password regex patterns
const uppercaseRegex = /[A-Z]/;
const lowercaseRegex = /[a-z]/;
const numberRegex = /[0-9]/;
const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

export const driverApplicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .nonempty("Name is required"),

  email: z
    .string()
    .email("Invalid email address")
    .nonempty("Email is required"),

  password: z
    .string()
    .min(8, LocalizedStrings.VALIDATE.PASSWORD.MIN_LENGTH)
    .regex(uppercaseRegex, LocalizedStrings.VALIDATE.PASSWORD.UPPERCASE)
    .regex(lowercaseRegex, LocalizedStrings.VALIDATE.PASSWORD.LOWERCASE)
    .regex(numberRegex, LocalizedStrings.VALIDATE.PASSWORD.NUMBER)
    .regex(specialCharRegex, LocalizedStrings.VALIDATE.PASSWORD.SPECIAL_CHAR),

  phone: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits")
    .nonempty("Phone number is required"),

  city: z
    .string()
    .min(2, "City name is too short")
    .max(50, "City name cannot exceed 50 characters")
    .nonempty("City is required"),

  vehicleType: z.string().nonempty("Vehicle type is required"),

  truckPhoto: z.string().nonempty("Truck photo is required"),
  drivingLicense: z.string().nonempty("Driving license is required"),
  insuranceProof: z.string().nonempty("Insurance proof is required"),
});
