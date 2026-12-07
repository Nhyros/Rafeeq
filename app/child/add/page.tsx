"use client";

import DynamicForm, { type FormField } from "@/components/DynamicForm";
import childSchema, { type Child } from "@/lib/childSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import type { z } from "zod";

type ChildFormInput = z.input<typeof childSchema>;

const childFields: FormField<ChildFormInput>[] = [
  { name: "name", type: "text", placeholder: "اسم الطفل" },
  { name: "dateOfBirth", type: "date", placeholder: "تاريخ ميلاد الطفل" },
  {
    name: "gender",
    type: "select",
    placeholder: "اختر جنس الطفل",
    options: ["ولد", "بنت", "آخر"],
  },
  { name: "height", type: "number", placeholder: "طول الطفل (سم)" },
  { name: "weight", type: "number", placeholder: "وزن الطفل (كم)" },
  {
    name: "emojies",
    type: "select",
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
    <div className="flex items-center justify-center" >
      <div className=" w-[40%] bg-palette-warmWhite p-5">
        <DynamicForm<ChildFormInput, Child>
          fields={childFields}
          resolver={zodResolver(childSchema)}
          onSubmit={saveChild}
          submitLabel="أضف طفلك"
          submitErrorMessage="فشل حفظ البيانات، يرجى المحاولة لاحقًا"
        />
      </div>
    </div>

  );
}
