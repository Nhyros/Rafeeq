import { z } from "zod";

export const growthRecordSchema = z.object({
  childId: z.string().min(1, "معرّف الطفل مطلوب"),
  height: z
    .number({ error: "الطول مطلوب" })
    .positive("الطول يجب أن يكون أكبر من صفر"),
  weight: z
    .number({ error: "الوزن مطلوب" })
    .positive("الوزن يجب أن يكون أكبر من صفر"),
  measuredAt: z.iso.date(),
});

export const storedGrowthRecordSchema = growthRecordSchema.extend({
  id: z.string().min(1),
  childName: z.string().min(1),
});

export type GrowthRecord = z.infer<typeof storedGrowthRecordSchema>;
