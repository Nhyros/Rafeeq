import dayjs, { type Dayjs } from "dayjs";

type ScheduleTiming =
  | { kind: "days"; value: number }
  | { kind: "months"; value: number }
  | { kind: "school"; grade: string };

export type ScheduledVaccine = {
  id: string;
  ageLabel: string;
  timing: ScheduleTiming;
  vaccine: string;
  dose: string;
  note?: string;
};

export type ScheduledVaccineStatus =
  | "completed"
  | "upcoming"
  | "due"
  | "conditional"
  | "school";

export const jordanVaccinationSchedule: ScheduledVaccine[] = [
  {
    id: "birth-bcg",
    ageLabel: "بعد الولادة",
    timing: { kind: "days", value: 0 },
    vaccine: "السل (BCG)",
    dose: "جرعة واحدة",
  },
  {
    id: "2m-hexa-1",
    ageLabel: "شهران (61 يومًا)",
    timing: { kind: "days", value: 61 },
    vaccine: "السداسي (Hexa)",
    dose: "الجرعة الأولى",
  },
  {
    id: "2m-pcv-1",
    ageLabel: "شهران (61 يومًا)",
    timing: { kind: "days", value: 61 },
    vaccine: "المكورات الرئوية (PCV)",
    dose: "الجرعة الأولى",
  },
  {
    id: "2m-rota-1",
    ageLabel: "شهران (61 يومًا)",
    timing: { kind: "days", value: 61 },
    vaccine: "الروتا (Rota)",
    dose: "الجرعة الأولى",
  },
  {
    id: "3m-hexa-2",
    ageLabel: "3 أشهر (91 يومًا)",
    timing: { kind: "days", value: 91 },
    vaccine: "السداسي (Hexa)",
    dose: "الجرعة الثانية",
  },
  {
    id: "3m-opv-1",
    ageLabel: "3 أشهر (91 يومًا)",
    timing: { kind: "days", value: 91 },
    vaccine: "شلل الأطفال الفموي (OPV)",
    dose: "الجرعة الأولى",
  },
  {
    id: "3m-rota-2",
    ageLabel: "3 أشهر (91 يومًا)",
    timing: { kind: "days", value: 91 },
    vaccine: "الروتا (Rota)",
    dose: "الجرعة الثانية",
  },
  {
    id: "4m-hexa-3",
    ageLabel: "4 أشهر (121 يومًا)",
    timing: { kind: "days", value: 121 },
    vaccine: "السداسي (Hexa)",
    dose: "الجرعة الثالثة",
  },
  {
    id: "4m-opv-2",
    ageLabel: "4 أشهر (121 يومًا)",
    timing: { kind: "days", value: 121 },
    vaccine: "شلل الأطفال الفموي (OPV)",
    dose: "الجرعة الثانية",
  },
  {
    id: "4m-pcv-2",
    ageLabel: "4 أشهر (121 يومًا)",
    timing: { kind: "days", value: 121 },
    vaccine: "المكورات الرئوية (PCV)",
    dose: "الجرعة الثانية",
  },
  {
    id: "4m-rota-3",
    ageLabel: "4 أشهر (121 يومًا)",
    timing: { kind: "days", value: 121 },
    vaccine: "الروتا (Rota)",
    dose: "الجرعة الثالثة",
  },
  {
    id: "9m-measles-1",
    ageLabel: "9 أشهر",
    timing: { kind: "months", value: 9 },
    vaccine: "الحصبة (Measles)",
    dose: "الجرعة الأولى",
  },
  {
    id: "9m-opv-3",
    ageLabel: "9 أشهر",
    timing: { kind: "months", value: 9 },
    vaccine: "شلل الأطفال الفموي (OPV)",
    dose: "الجرعة الثالثة",
  },
  {
    id: "9m-vitamin-a",
    ageLabel: "9 أشهر",
    timing: { kind: "months", value: 9 },
    vaccine: "فيتامين A",
    dose: "100,000 وحدة دولية",
  },
  {
    id: "12m-mmr-1",
    ageLabel: "12 شهرًا",
    timing: { kind: "months", value: 12 },
    vaccine: "الثلاثي الفيروسي (MMR)",
    dose: "الجرعة الأولى",
  },
  {
    id: "12m-hepa-1",
    ageLabel: "12 شهرًا",
    timing: { kind: "months", value: 12 },
    vaccine: "التهاب الكبد A (HepA)",
    dose: "الجرعة الأولى",
  },
  {
    id: "12m-pcv-3",
    ageLabel: "12 شهرًا",
    timing: { kind: "months", value: 12 },
    vaccine: "المكورات الرئوية (PCV)",
    dose: "الجرعة الثالثة",
  },
  {
    id: "12m-varicella",
    ageLabel: "12 شهرًا",
    timing: { kind: "months", value: 12 },
    vaccine: "الجدري المائي (Varicella)",
    dose: "حسب الأهلية",
    note: "تحققوا من الأهلية مع المركز الصحي.",
  },
  {
    id: "18m-mmr-2",
    ageLabel: "18 شهرًا",
    timing: { kind: "months", value: 18 },
    vaccine: "الثلاثي الفيروسي (MMR)",
    dose: "الجرعة الثانية",
  },
  {
    id: "18m-hepa-2",
    ageLabel: "18 شهرًا",
    timing: { kind: "months", value: 18 },
    vaccine: "التهاب الكبد A (HepA)",
    dose: "الجرعة الثانية",
  },
  {
    id: "18m-dpt-booster",
    ageLabel: "18 شهرًا",
    timing: { kind: "months", value: 18 },
    vaccine: "الثلاثي البكتيري (DPT)",
    dose: "جرعة داعمة",
  },
  {
    id: "18m-opv-booster",
    ageLabel: "18 شهرًا",
    timing: { kind: "months", value: 18 },
    vaccine: "شلل الأطفال الفموي (OPV)",
    dose: "جرعة داعمة",
  },
  {
    id: "18m-vitamin-a",
    ageLabel: "18 شهرًا",
    timing: { kind: "months", value: 18 },
    vaccine: "فيتامين A",
    dose: "200,000 وحدة دولية",
  },
  {
    id: "grade-1-td",
    ageLabel: "الصف الأول الأساسي",
    timing: { kind: "school", grade: "الصف الأول الأساسي" },
    vaccine: "الكزاز والدفتيريا (Td/DT)",
    dose: "جرعة داعمة",
  },
  {
    id: "grade-1-opv",
    ageLabel: "الصف الأول الأساسي",
    timing: { kind: "school", grade: "الصف الأول الأساسي" },
    vaccine: "شلل الأطفال الفموي (OPV)",
    dose: "جرعة داعمة",
  },
  {
    id: "grade-10-td",
    ageLabel: "الصف العاشر الأساسي",
    timing: { kind: "school", grade: "الصف العاشر الأساسي" },
    vaccine: "الكزاز والدفتيريا (Td)",
    dose: "جرعة داعمة",
  },
];

export function getVaccineDueDate(
  dateOfBirth: string,
  timing: ScheduleTiming,
): Dayjs | null {
  const birthDate = dayjs(`${dateOfBirth}T00:00`);
  if (!birthDate.isValid() || timing.kind === "school") return null;

  return birthDate.add(timing.value, timing.kind);
}

export function getScheduledVaccineStatus(
  vaccine: ScheduledVaccine,
  dateOfBirth: string,
  completed: boolean,
  today = dayjs(),
): ScheduledVaccineStatus {
  if (completed) return "completed";
  if (vaccine.id === "12m-varicella") return "conditional";
  if (vaccine.timing.kind === "school") return "school";

  const dueDate = getVaccineDueDate(dateOfBirth, vaccine.timing);
  return dueDate && dueDate.isAfter(today, "day") ? "upcoming" : "due";
}
