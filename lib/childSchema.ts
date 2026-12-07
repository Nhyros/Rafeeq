import { emoji, z } from "zod";

const numberInput = (value: unknown) =>
  typeof value === "number" && Number.isNaN(value) ? undefined : value;

const childSchema = z.object({
  name: z.string().min(1, "الاسم مطلوب"),
  age: z.preprocess(
    numberInput,
    z.number({ error: "العمر مطلوب" }).int().positive("العمر مطلوب"),
  ),
  gender: z.enum(["ولد", "بنت", "آخر"], { error: "الجنس مطلوب" }),
  height: z.preprocess(
    numberInput,
    z.number({ error: "الطول مطلوب" }).positive("الطول مطلوب"),
  ),
  weight: z.preprocess(
    numberInput,
    z.number({ error: "الوزن مطلوب" }).positive("الوزن مطلوب"),
  ),
  emojies: z.enum(['🐘','🐼','🐢','🦊','🐰','🐻'],{ error: "الشكل مطلوب" })
});

export default childSchema;
export type Child = z.infer<typeof childSchema>;