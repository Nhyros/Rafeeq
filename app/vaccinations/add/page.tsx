"use client";

import DynamicForm, { type FormField } from "@/components/DynamicForm";
import {
  storedVaccinationReminderSchema,
  vaccinationReminderSchema,
  type VaccinationReminder,
} from "@/lib/vaccinationReminderSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { z } from "zod";

type VaccinationFormInput = z.input<typeof vaccinationReminderSchema>;
type StoredChild = { id: string; name: string };

function isStoredChild(value: unknown): value is StoredChild {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

export default function AddVaccinationReminderPage() {
  const router = useRouter();
  const [children, setChildren] = useState<StoredChild[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedChildren = window.localStorage.getItem("child");
      const parsed: unknown = savedChildren ? JSON.parse(savedChildren) : null;
      const storedChildren = Array.isArray(parsed)
        ? parsed.filter(isStoredChild)
        : isStoredChild(parsed)
          ? [parsed]
          : [];

      setChildren(storedChildren);
    } catch {
      setLoadError("تعذر تحميل بيانات الأطفال. يرجى إعادة المحاولة.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fields: FormField<VaccinationFormInput>[] = [
    {
      name: "childId",
      type: "select",
      placeholder: "اختر الطفل",
      options: children.map((child) => ({
        label: child.name,
        value: child.id,
      })),
    },
    {
      name: "vaccineName",
      type: "text",
      placeholder: "اسم المطعوم",
    },
    { name: "dose", type: "text", placeholder: "رقم الجرعة" },
    {
      name: "dueDate",
      type: "date",
      placeholder: "تاريخ موعد التطعيم",
    },
  ];

  async function saveReminder(data: VaccinationFormInput) {
    const child = children.find((savedChild) => savedChild.id === data.childId);
    if (!child) {
      throw new Error("The selected child is no longer available.");
    }

    const savedReminders = window.localStorage.getItem("vaccinationReminders");
    const parsed: unknown = savedReminders ? JSON.parse(savedReminders) : [];
    const existing: VaccinationReminder[] =
      storedVaccinationReminderSchema.array().parse(parsed);
    const reminder: VaccinationReminder = {
      ...data,
      id: crypto.randomUUID(),
      childName: child.name,
    };

    window.localStorage.setItem(
      "vaccinationReminders",
      JSON.stringify([...existing, reminder]),
    );
    window.dispatchEvent(new Event("vaccination-reminders-updated"));
    router.push("/vaccinations");
  }

  return (
    <section className="w-full max-w-[720px] justify-self-center self-center px-5 py-10">
      <h1 className="mb-6 text-3xl font-extrabold text-palette-ink">
        إضافة تذكير تطعيم
      </h1>

      {loadError ? (
        <p role="alert" className="text-red-600">
          {loadError}
        </p>
      ) : isLoading ? (
        <p className="text-palette-muted">جارٍ تحميل بيانات الأطفال...</p>
      ) : children.length === 0 ? (
        <div className="rounded-2xl border border-palette-border bg-white p-6">
          <p className="mb-4 text-palette-muted">
            أضف بيانات طفلك قبل إنشاء تذكير التطعيم.
          </p>
          <Link
            href="/child/add"
            className="rounded-xl bg-palette-medicalTeal px-4 py-2 font-bold text-white hover:brightness-95"
          >
            أضف طفلًا
          </Link>
        </div>
      ) : (
        <div className="flex justify-center items-center">
            <div className="rounded-2xl w-[50%] bg-palette-warmWhite p-5">
            <DynamicForm<VaccinationFormInput>
                fields={fields}
                resolver={zodResolver(vaccinationReminderSchema)}
                onSubmit={saveReminder}
                submitLabel="احفظ التذكير"
                submitErrorMessage="تعذر حفظ التذكير، يرجى المحاولة لاحقًا"
            />
            </div>
        </div>
      )}
    </section>
  );
}
