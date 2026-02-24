import { z } from "zod";
export const forgotPasswordScheme = z.object({
  email: z.string().email("Invalid email address"),
});
export type forgotPasswordType = z.infer<typeof forgotPasswordScheme>;