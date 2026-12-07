import dayjs from "dayjs";
import { z } from "zod";

export const vaccinationReminderSchema = z.object({
  childId: z.string().min(1, "اختر الطفل"),
  vaccineName: z.string().trim().min(1, "اسم المطعوم مطلوب"),
  dose: z.string().trim().min(1, "رقم الجرعة مطلوب"),
  dueDate: z.iso.date().refine(
    (value) => !dayjs(`${value}T00:00`).isBefore(dayjs(), "day"),
    { error: "تاريخ الموعد لا يمكن أن يكون في الماضي" },
  ),
});

export const storedVaccinationReminderSchema =
  vaccinationReminderSchema.extend({
    id: z.string().min(1),
    childName: z.string().min(1),
    completedAt: z.iso.datetime().optional(),
  });

export type VaccinationReminder = z.infer<
  typeof storedVaccinationReminderSchema
>;
