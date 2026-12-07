"use client";

import dayjs from "dayjs";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";
import {
  storedGrowthRecordSchema,
  type GrowthRecord,
} from "@/lib/growthRecordSchema";
import type { Child } from "@/lib/childSchema";

type SavedChild = Child & { id?: string };
type Measurement = "height" | "weight";

function getAge(dateOfBirth: string) {
  return dayjs().diff(dayjs(`${dateOfBirth}T00:00`), "year");
}

function ViewProfile({
  child,
  onBack,
  onUpdateMeasurement,
}: {
  child: SavedChild;
  onBack: () => void;
  onUpdateMeasurement: (measurement: Measurement, value: number) => void;
}) {
  const [editingMeasurement, setEditingMeasurement] =
    useState<Measurement | null>(null);
  const [measurementValue, setMeasurementValue] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);

  const details: {
    label: string;
    value: string;
    measurement?: Measurement;
  }[] = [
    {
      label: "العمر",
      value: child.dateOfBirth
        ? `${getAge(child.dateOfBirth)} سنة`
        : "غير محدد",
    },
    {
      label: "الطول",
      value: `${child.height} سم`,
      measurement: "height",
    },
    {
      label: "الوزن",
      value: `${child.weight} كجم`,
      measurement: "weight",
    },
  ];

  function submitMeasurement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingMeasurement) return;

    const value = Number(measurementValue);
    if (!Number.isFinite(value) || value <= 0) {
      setSaveError("أدخل قيمة أكبر من صفر.");
      return;
    }

    try {
      onUpdateMeasurement(editingMeasurement, value);
      setEditingMeasurement(null);
      setSaveError(null);
    } catch {
      setSaveError("تعذر حفظ القياس، يرجى المحاولة لاحقًا.");
    }
  }

  return (
    <section className="w-full max-w-[720px] justify-self-center self-center px-5 ">
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 bg-transparent px-0 text-palette-medicalTeal hover:underline"
        >
          العودة إلى الأطفال
        </button>

        <Link
          href="/child/add"
          className="rounded-xl bg-palette-medicalTeal px-4 py-2 font-bold text-white hover:brightness-95"
        >
          أضف طفلًا
        </Link>
      </div>

      <article className="overflow-hidden bg-white shadow-sm">
        <header className="bg-palette-paleSage px-6 py-8 text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-white text-5xl">
            {child.emojies}
          </div>
          <h1 className="mb-1 mt-4 text-3xl font-extrabold text-palette-ink">
            {child.name}
          </h1>
          <p className="m-0 text-palette-muted">{child.gender}</p>
        </header>

        <div className="grid gap-3 p-5 sm:grid-cols-3">
          {details.map(({ label, value, measurement }) => (
            <div key={label} className="rounded-2xl bg-palette-warmWhite p-4">
              <p className="m-0 text-sm text-palette-muted">{label}</p>
              <p className="mb-3 mt-2 text-xl font-bold text-palette-ink">
                {value}
              </p>
              {measurement && (
                <>
                  <button
                    type="button"
                    className="w-full"
                    onClick={() => {
                      setEditingMeasurement(measurement);
                      setMeasurementValue(String(child[measurement]));
                      setSaveError(null);
                    }}
                  >
                    حدث {label}
                  </button>
                  {editingMeasurement === measurement && (
                    <form
                      className="mt-3 flex flex-col gap-2"
                      onSubmit={submitMeasurement}
                    >
                      <label
                        htmlFor={`update-${measurement}`}
                        className="text-sm text-palette-muted"
                      >
                        القيمة الجديدة (
                        {measurement === "height" ? "سم" : "كجم"})
                      </label>
                      <input
                        id={`update-${measurement}`}
                        type="number"
                        min="0.01"
                        step="any"
                        required
                        value={measurementValue}
                        onChange={(event) =>
                          setMeasurementValue(event.target.value)
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900"
                      />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1">
                          حفظ
                        </button>
                        <button
                          type="button"
                          className="flex-1 bg-gray-400 hover:brightness-95"
                          onClick={() => {
                            setEditingMeasurement(null);
                            setSaveError(null);
                          }}
                        >
                          إلغاء
                        </button>
                      </div>
                      {saveError && (
                        <p role="alert" className="m-0 text-sm text-red-600">
                          {saveError}
                        </p>
                      )}
                    </form>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

      </article>
    </section>
  );
}

function ChildList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [savedChildren, setSavedChildren] = useLocalStorage<
    SavedChild | (SavedChild | null)[] | null
  >("child", null);
  const [viewProfileIndex, setViewProfileIndex] = useState<number | null>(null);
  const [dismissSingleProfile, setDismissSingleProfile] = useState(false);

  const children = savedChildren
    ? Array.isArray(savedChildren)
      ? savedChildren.filter((child): child is SavedChild => child !== null)
      : [savedChildren]
    : [];
  const requestedChildIndex = children.findIndex(
    (child) => child.id === searchParams.get("childId"),
  );

  function deleteProfile(index: number) {
    const remainingChildren = children.filter(
      (_, childIndex) => childIndex !== index,
    );
    setSavedChildren(remainingChildren.length ? remainingChildren : null);
  }

  function updateMeasurement(
    childIndex: number,
    measurement: Measurement,
    value: number,
  ) {
    const child = children[childIndex];
    if (!child?.id) {
      throw new Error("The selected child has no saved identifier.");
    }

    const updatedChild = { ...child, [measurement]: value };
    const updatedChildren = children.map((savedChild, index) =>
      index === childIndex ? updatedChild : savedChild,
    );
    const savedRecords = window.localStorage.getItem("growthRecords");
    const parsed: unknown = savedRecords ? JSON.parse(savedRecords) : [];
    const existing = storedGrowthRecordSchema.array().parse(parsed);
    const record: GrowthRecord = {
      id: crypto.randomUUID(),
      childId: child.id,
      childName: child.name,
      height: measurement === "height" ? value : child.height,
      weight: measurement === "weight" ? value : child.weight,
      measuredAt: dayjs().format("YYYY-MM-DD"),
    };

    window.localStorage.setItem(
      "growthRecords",
      JSON.stringify([...existing, record]),
    );
    setSavedChildren(updatedChildren);
    window.dispatchEvent(new Event("growth-records-updated"));
  }

  const profileIndex =
    requestedChildIndex >= 0
      ? requestedChildIndex
      : viewProfileIndex ??
        (!dismissSingleProfile && children.length === 1 ? 0 : null);
  const profileToShow =
    profileIndex === null ? null : children[profileIndex] ?? null;

  if (profileToShow !== null && profileIndex !== null) {
    return (
      <ViewProfile
        child={profileToShow}
        onUpdateMeasurement={(measurement, value) =>
          updateMeasurement(profileIndex, measurement, value)
        }
        onBack={() => {
          setViewProfileIndex(null);
          setDismissSingleProfile(true);
          router.replace("/child");
        }}
      />
    );
  }

  return (
    <section className="w-full max-w-[720px] justify-self-center self-center px-5">
      <div className="mb-6 flex flex-row items-center justify-between gap-4">
        <h1 className="m-0 text-3xl font-extrabold text-palette-ink">
          الأطفال
        </h1>
        <Link
          href="/child/add"
          className="rounded-xl bg-palette-medicalTeal px-4 py-2 font-bold text-white hover:brightness-95"
        >
          أضف طفلًا
        </Link>
      </div>

      {children.length ? (
        <div className="flex flex-wrap gap-4">
          {children.map((child, index) => (
            <article
              key={`${child.name}-${index}`}
              className="flex flex-col gap-3 rounded-2xl border border-palette-border bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-palette-paleSage text-3xl">
                  {child.emojies}
                </div>
                <div>
                  <h2 className="m-0 text-xl font-bold text-palette-ink">
                    {child.name}
                  </h2>
                  <p className="mb-0 mt-1 text-sm text-palette-muted">
                    {child.gender}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {[
                  {
                    label: "العمر",
                    value: child.dateOfBirth
                      ? `${getAge(child.dateOfBirth)} سنة`
                      : "غير محدد",
                  },
                  { label: "الطول", value: `${child.height} سم` },
                  { label: "الوزن", value: `${child.weight} كجم` },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 rounded-xl bg-palette-warmWhite p-3"
                  >
                    <span className="text-sm text-palette-muted">{label}</span>
                    <span className="font-bold text-palette-ink">{value}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setViewProfileIndex(index);
                  setDismissSingleProfile(false);
                }}
              >
                عرض ملف الطفل
              </button>
              <button
                type="button"
                onClick={() => deleteProfile(index)}
                className="bg-red-500 hover:brightness-95"
              >
                احذف الملف
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-palette-border bg-white p-8 text-center">
          <p className="m-0 text-palette-muted">
            أضف بيانات طفلك لعرضها هنا.
          </p>
        </div>
      )}
    </section>
  );
}

export default function ChildProfile() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <Suspense fallback={null}>
      <ChildList />
    </Suspense>
  );
}