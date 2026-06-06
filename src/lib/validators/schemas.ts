import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const uploadPaperSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  subject: z.string().min(1, "Please select a subject"),
  year: z
    .number()
    .int()
    .min(2010, "Year must be 2010 or later")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
});

export const generatePredictionSchema = z.object({
  subject: z.string().min(1, "Please select a subject"),
  difficultyLevel: z.enum(["easy", "medium", "hard"]),
  paperIds: z.array(z.string()).min(1, "Select at least one paper"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type UploadPaperInput = z.infer<typeof uploadPaperSchema>;
export type GeneratePredictionInput = z.infer<typeof generatePredictionSchema>;
