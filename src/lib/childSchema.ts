import { z } from "zod";

const childSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().int().positive("Age must be a positive integer"),
  gender: z.enum(["male", "female", "other"]),
  height: z.number().positive("Height must be a positive number").optional(),
  weight: z.number().positive("Weight must be a positive number").optional(),
});

export default childSchema;
export type Child = z.infer<typeof childSchema>;