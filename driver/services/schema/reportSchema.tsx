import { z } from "zod";

export const reportSchema = z.object({
  reason: z.string().min(1, "Reason is required"),
  description: z.string().min(1, "Description is required"),
  photoUri: z.string().optional(),
});
