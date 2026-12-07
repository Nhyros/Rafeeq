"use client";

import type { VaccinationReminder } from "@/lib/vaccinationReminderSchema";
import { storedVaccinationReminderSchema } from "@/lib/vaccinationReminderSchema";
import dayjs from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function VaccinationsPage() {
  const [reminders, setReminders] = useState<VaccinationReminder[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function loadReminders() {
      try {
        const savedReminders = window.localStorage.getItem(
          "vaccinationReminders",
        );
        const parsed: unknown = savedReminders ? JSON.parse(savedReminders) : [];
        setReminders(storedVaccinationReminderSchema.array().parse(parsed));
        setLoadError(null);
      } catch {
        setLoadError("تعذر تحميل مواعيد التطعيم. يرجى إعادة المحاولة.");
      } finally {
        setIsLoading(false);
      }
    }

    loadReminders();
    window.addEventListener("vaccination-reminders-updated", loadReminders);
    return () =>
      window.removeEventListener("vaccination-reminders-updated", loadReminders);
  }, []);

  function markReminderComplete(reminderId: string) {
    const updatedReminders = reminders.map((reminder) =>
      reminder.id === reminderId
        ? { ...reminder, completedAt: new Date().toISOString() }
        : reminder,
    );

    try {
      window.localStorage.setItem(
        "vaccinationReminders",
        JSON.stringify(updatedReminders),
      );
      setReminders(updatedReminders);
      setSaveError(null);
    } catch {
      setSaveError("تعذر تسجيل التطعيم كمكتمل. يرجى المحاولة لاحقًا.");
    }
  }

  const upcomingReminders = reminders
    .filter((reminder) => !reminder.completedAt)
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate));
  const completedReminders = reminders
    .filter((reminder) => reminder.completedAt)
    .sort((first, second) =>
      (second.completedAt ?? "").localeCompare(first.completedAt ?? ""),
    );

  return (
    <section className="max-w-[720px] self-center px-[clamp(24px,8vw,96px)] py-16 max-[720px]:min-h-[360px] max-[720px]:px-5 max-[720px]:py-12">
      <h1 className="m-0 text-[clamp(38px,6vw,64px)] leading-[1.25] tracking-[-1px] text-palette-ink">
        التطعيمات
      </h1>
      <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted max-[720px]:mb-6">
        تابع مواعيد التطعيمات وجرعاتها.
      </p>
      <Link
        href="/vaccinations/add"
        className="inline-block rounded-xl bg-palette-medicalTeal px-4 py-3 font-bold text-white hover:brightness-95"
      >
        أضف موعد تطعيم
      </Link>

      {loadError ? (
        <p role="alert" className="mt-6 text-red-600">
          {loadError}
        </p>
      ) : isLoading ? (
        <p className="mt-6 text-palette-muted">جارٍ تحميل المواعيد...</p>
      ) : (
        <div className="mt-8 flex flex-col gap-10">
          {saveError && (
            <p role="alert" className="m-0 text-red-600">
              {saveError}
            </p>
          )}

          <section>
            <h2 className="text-2xl font-bold text-palette-ink">
              مواعيد قادمة
            </h2>
            {upcomingReminders.length === 0 ? (
              <p className="text-palette-muted">
                لا توجد مواعيد تطعيم قادمة.
              </p>
            ) : (
              <ul className="flex list-none flex-col gap-3 p-0">
                {upcomingReminders.map((reminder) => (
                  <li
                    key={reminder.id}
                    className="rounded-2xl border border-palette-border bg-white p-5"
                  >
                    <h3 className="m-0 text-xl font-bold text-palette-ink">
                      {reminder.vaccineName}
                    </h3>
                    <p className="mb-0 mt-2 text-palette-muted">
                      الطفل: {reminder.childName} · الجرعة: {reminder.dose}
                    </p>
                    <p className="mb-4 mt-1 text-palette-muted">
                      الموعد:{" "}
                      {dayjs(`${reminder.dueDate}T00:00`).format("YYYY/MM/DD")}
                    </p>
                    <button
                      type="button"
                      onClick={() => markReminderComplete(reminder.id)}
                      className="rounded-xl bg-palette-medicalTeal px-4 py-2 font-bold text-white hover:brightness-95"
                    >
                      سجّل التطعيم كمكتمل
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-bold text-palette-ink">
              سجل التطعيمات المكتملة
            </h2>
            {completedReminders.length === 0 ? (
              <p className="text-palette-muted">
                لم تُسجّل تطعيمات مكتملة بعد.
              </p>
            ) : (
              <ul className="flex list-none flex-col gap-3 p-0">
                {completedReminders.map((reminder) => (
                  <li
                    key={reminder.id}
                    className="rounded-2xl border border-palette-border bg-white p-5"
                  >
                    <h3 className="m-0 text-xl font-bold text-palette-ink">
                      {reminder.vaccineName}
                    </h3>
                    <p className="mb-0 mt-2 text-palette-muted">
                      الطفل: {reminder.childName} · الجرعة: {reminder.dose}
                    </p>
                    <p className="mb-0 mt-1 text-palette-muted">
                      موعد التطعيم:{" "}
                      {dayjs(`${reminder.dueDate}T00:00`).format("YYYY/MM/DD")}
                    </p>
                    <p className="mb-0 mt-1 text-palette-muted">
                      تاريخ الإنجاز:{" "}
                      {dayjs(reminder.completedAt).format("YYYY/MM/DD")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
