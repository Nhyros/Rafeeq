"use client";

import {
  getScheduledVaccineStatus,
  getVaccineDueDate,
  jordanVaccinationSchedule,
} from "@/lib/jordanVaccinationSchedule";
import type { Child } from "@/lib/childSchema";
import dayjs from "dayjs";
import {
  BookOpen,
  CalendarCheck,
  Ruler,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";

type SavedChild = Child & { id?: string };
type VaccineCompletion = {
  childId: string;
  vaccineId: string;
  completedAt: string;
};

function DashboardCard({
  href,
  label,
  value,
  detail,
  icon: Icon,
}: {
  href: string;
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="flex min-h-44 flex-col items-start rounded-3xl bg-[#f2f2f2] p-5 text-right no-underline transition hover:bg-[#ececec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-palette-medicalTeal max-[420px]:p-4"
    >
      <Icon size={25} className="text-palette-medicalTeal" aria-hidden="true" />
      <h2 className="mb-0 mt-4 text-lg font-bold text-palette-ink">{label}</h2>
      <p className="mb-0 mt-3 text-3xl font-extrabold text-palette-ink">
        {value}
      </p>
      <p className="mb-0 mt-auto pt-3 text-sm text-palette-muted">{detail}</p>
    </Link>
  );
}

function HomeContent() {
  const [savedChildren] = useLocalStorage<
    SavedChild | (SavedChild | null)[] | null
  >("child", null);
  const [savedCompletions] = useLocalStorage<VaccineCompletion[]>(
    "vaccinationScheduleCompletions",
    [],
  );
  const [selectedChildId, setSelectedChildId] = useState("");
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);
  useEffect(() => {
    try {
      setSelectedChildId(
        window.localStorage.getItem("selectedChildId") ?? "",
      );
    } catch {
      setSelectionError("تعذر تحميل الطفل المحدد.");
    }
  }, []);
  if (!isMounted) return null;

  const children = savedChildren
    ? Array.isArray(savedChildren)
      ? savedChildren.filter((child): child is SavedChild => child !== null)
      : [savedChildren]
    : [];
  const selectedChild =
    children.find((child) => (child.id ?? child.name) === selectedChildId) ??
    children[0];
  const completions = savedCompletions ?? [];
  const today = dayjs().startOf("day");
  const schedule = selectedChild
    ? jordanVaccinationSchedule.map((vaccine) => {
        const completed = completions.some(
          (record) =>
            selectedChild.id &&
            record.childId === selectedChild.id &&
            record.vaccineId === vaccine.id,
        );
        const dueDate = getVaccineDueDate(
          selectedChild.dateOfBirth,
          vaccine.timing,
        );

        return {
          vaccineName: vaccine.vaccine,
          completed,
          dueDate,
          status: getScheduledVaccineStatus(
            vaccine,
            selectedChild.dateOfBirth,
            completed,
          ),
        };
      })
    : [];
  const completedCount = schedule.filter(({ completed }) => completed).length;
  const completionPercentage = schedule.length
    ? Math.round((completedCount / schedule.length) * 100)
    : 0;
  const appointmentCount = schedule.filter(
    ({ completed, dueDate, status }) =>
      !completed &&
      dueDate &&
      (status === "due" ||
        (status === "upcoming" && dueDate.diff(today, "day") <= 30)),
  ).length;
  const reminder = schedule
    .filter(
      ({ completed, dueDate, status }) =>
        !completed &&
        dueDate &&
        (status === "due" ||
          (status === "upcoming" && dueDate.diff(today, "day") <= 7)),
    )
    .sort((first, second) => first.dueDate!.diff(second.dueDate!))[0];
  const appointmentDetail = reminder
    ? `${
        reminder.status === "due"
          ? reminder.dueDate?.isBefore(today, "day")
            ? "متأخر"
            : "موعد اليوم"
          : "موعد قريب"
      }: ${reminder.vaccineName}`
    : "لا توجد جرعات مستحقة خلال 30 يومًا";

  function selectChild(childId: string) {
    try {
      window.localStorage.setItem("selectedChildId", childId);
      setSelectedChildId(childId);
      setSelectionError(null);
    } catch {
      setSelectionError("تعذر حفظ الطفل المحدد. يرجى المحاولة لاحقًا.");
    }
  }

  return (
    <section className="w-full max-w-[900px] justify-self-center self-center px-6 py-10 max-[720px]:px-5">
      <h1 className="mb-7 mt-0 text-3xl font-extrabold text-palette-ink">
        لوحة المتابعة الصحية
      </h1>

      {children.length > 0 && (
        <div className="mb-5 rounded-2xl border border-palette-border bg-white p-4">
          <label
            htmlFor="home-child"
            className="mb-2 block font-bold text-palette-ink"
          >
            الطفل المتابَع
          </label>
          <select
            id="home-child"
            value={selectedChild ? selectedChild.id ?? selectedChild.name : ""}
            onChange={(event) => selectChild(event.target.value)}
            className="w-full rounded-xl border border-palette-border bg-white p-3 text-palette-ink"
          >
            {children.map((child) => (
              <option key={child.id ?? child.name} value={child.id ?? child.name}>
                {child.name}
              </option>
            ))}
          </select>
          {selectionError && (
            <p role="alert" className="mb-0 mt-2 text-sm text-red-600">
              {selectionError}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 max-[420px]:gap-3">
        <DashboardCard
          href="/vaccinations"
          label="المطاعيم"
          value={`${completionPercentage}%`}
          detail="نسبة الإنجاز"
          icon={Syringe}
        />
        <DashboardCard
          href="/growth"
          label="النمو"
          value="متابعة"
          detail="الوزن والطول"
          icon={Ruler}
        />
        <Link
          href="/health-guide"
          className="flex min-h-44 flex-col items-start rounded-3xl bg-[#f2f2f2] p-5 text-right no-underline transition hover:bg-[#ececec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-palette-medicalTeal max-[420px]:p-4"
        >
          <BookOpen size={25} className="text-violet-500" aria-hidden="true" />
          <h2 className="mb-0 mt-4 text-lg font-bold text-palette-ink">
            التثقيف الصحي
          </h2>
          <p className="mb-0 mt-3 text-3xl font-extrabold text-palette-ink">
            دليل
          </p>
          <p className="mb-0 mt-auto pt-3 text-sm text-palette-muted">
            معلومات للأم
          </p>
        </Link>
        <DashboardCard
          href="/vaccinations"
          label="المواعيد"
          value={String(appointmentCount)}
          detail={appointmentDetail}
          icon={CalendarCheck}
        />
      </div>

      {children.length === 0 && (
        <Link
          href="/child/add"
          className="mt-5 block rounded-2xl bg-palette-medicalTeal p-4 text-center font-bold text-white no-underline hover:brightness-95"
        >
          أضيفي بيانات طفلك لبدء المتابعة
        </Link>
      )}

    </section>
  );
}

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  return <HomeContent />;
}
