"use client";

import DynamicForm, { type FormField } from "@/components/DynamicForm";
import childSchema, { type Child } from "@/lib/childSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import type { z } from "zod";

type ChildFormInput = z.input<typeof childSchema>;

const childFields: FormField<ChildFormInput>[] = [
  { name: "name", type: "text", label: "اسم الطفل", placeholder: "اسم الطفل" },
  {
    name: "dateOfBirth",
    type: "date",
    label: "تاريخ الميلاد",
    placeholder: "تاريخ ميلاد الطفل",
  },
  {
    name: "gender",
    type: "select",
    label: "الجنس",
    placeholder: "اختر جنس الطفل",
    options: ["ولد", "بنت", "آخر"],
  },
  {
    name: "height",
    type: "number",
    label: "الطول (سم)",
    placeholder: "طول الطفل",
  },
  {
    name: "weight",
    type: "number",
    label: "الوزن (كجم)",
    placeholder: "وزن الطفل",
  },
  {
    name: "emojies",
    type: "select",
    label: "الصورة الرمزية",
    placeholder: "اختر شكل",
    options: ["🐘", "🐼", "🐢", "🦊", "🐰", "🐻"],
  },
];

export default function AddChildPage() {
  const router = useRouter();

  function saveChild(data: Child) {
    const savedChildren = window.localStorage.getItem("child");
    const existing = savedChildren
      ? (JSON.parse(savedChildren) as Child | (Child | null)[] | null)
      : null;
    const children = existing
      ? Array.isArray(existing)
        ? existing.filter((child): child is Child => child !== null)
        : [existing]
      : [];

    window.localStorage.setItem(
      "child",
      JSON.stringify([...children, { ...data, id: crypto.randomUUID() }]),
    );
    router.push("/child");
  }

  return (
    <section className="w-full max-w-[560px] justify-self-center self-center px-5 py-10">
      <div className="rounded-3xl border border-palette-border bg-white p-6 shadow-sm max-[480px]:p-5">
        <h1 className="m-0 text-3xl font-extrabold text-palette-ink">
          أضف طفلًا
        </h1>
        <p className="mb-6 mt-2 leading-7 text-palette-muted">
          أدخل بيانات طفلك لعرض جدول المطاعيم ومتابعة نموه.
        </p>
        <DynamicForm<ChildFormInput, Child>
          fields={childFields}
          resolver={zodResolver(childSchema)}
          onSubmit={saveChild}
          submitLabel="أضف طفلك"
          submitErrorMessage="فشل حفظ البيانات، يرجى المحاولة لاحقًا"
        />
      </div>
    </section>
  );
}
