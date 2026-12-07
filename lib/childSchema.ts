import { z } from "zod";
import dayjs from "dayjs";

const numberInput = (value: unknown) =>
  typeof value === "number" && Number.isNaN(value) ? undefined : value;

const childSchema = z.object({
  name: z.string().min(1, "الاسم مطلوب"),
  dateOfBirth: z.iso.date().refine(
    (value) => !dayjs(`${value}T00:00`).isAfter(dayjs(), "day"),
    { error: "تاريخ الميلاد لا يمكن أن يكون في المستقبل" },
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