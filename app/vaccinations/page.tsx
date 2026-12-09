"use client";

import {
  getScheduledVaccineStatus,
  getVaccineDueDate,
  jordanVaccinationSchedule,
} from "@/lib/jordanVaccinationSchedule";
import dayjs from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";

type SavedChild = { id: string; name: string; dateOfBirth: string };
type VaccineCompletion = {
  childId: string;
  vaccineId: string;
  completedAt: string;
};

function isSavedChild(value: unknown): value is SavedChild {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "dateOfBirth" in value &&
    typeof value.dateOfBirth === "string" &&
    dayjs(`${value.dateOfBirth}T00:00`).isValid()
  );
}

function isVaccineCompletion(value: unknown): value is VaccineCompletion {
  return (
    typeof value === "object" &&
    value !== null &&
    "childId" in value &&
    typeof value.childId === "string" &&
    "vaccineId" in value &&
    typeof value.vaccineId === "string" &&
    "completedAt" in value &&
    typeof value.completedAt === "string"
  );
}

const statusLabels = {
  completed: "تم أخذه",
  upcoming: "قادم",
  due: "لم يؤخذ",
  conditional: "حسب الأهلية",
  school: "حسب الصف الدراسي",
};

const statusStyles = {
  completed: "bg-emerald-100 text-emerald-800",
  upcoming: "bg-gray-100 text-gray-700",
  due: "bg-orange-100 text-orange-800",
  conditional: "bg-amber-100 text-amber-800",
  school: "bg-blue-100 text-blue-800",
};

export default function VaccinationsPage() {
  const [children, setChildren] = useState<SavedChild[]>([]);
  const [selectedChildId, setSelectedChildId] = useState("");
  const [completions, setCompletions] = useState<VaccineCompletion[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedChildren = window.localStorage.getItem("child");
      const parsedChildren: unknown = savedChildren
        ? JSON.parse(savedChildren)
        : [];
      const childItems = Array.isArray(parsedChildren)
        ? parsedChildren.filter((child) => child !== null)
        : parsedChildren
          ? [parsedChildren]
          : [];

      const savedCompletions = window.localStorage.getItem(
        "vaccinationScheduleCompletions",
      );
      const parsedCompletions: unknown = savedCompletions
        ? JSON.parse(savedCompletions)
        : [];

      if (
        !childItems.every(isSavedChild) ||
        !Array.isArray(parsedCompletions) ||
        !parsedCompletions.every(isVaccineCompletion)
      ) {
        throw new Error("Invalid saved vaccination data.");
      }

      const savedSelectedChildId =
        window.localStorage.getItem("selectedChildId");
      setChildren(childItems);
      setSelectedChildId(
        childItems.find((child) => child.id === savedSelectedChildId)?.id ??
          childItems[0]?.id ??
          "",
      );
      setCompletions(parsedCompletions);
    } catch {
      setLoadError("تعذر تحميل بيانات جدول المطاعيم. يرجى إعادة المحاولة.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  function toggleVaccineCompletion(vaccineId: string) {
    const child = children.find(({ id }) => id === selectedChildId);
    if (!child) return;

    const alreadyCompleted = completions.some(
      (completion) =>
        completion.childId === child.id && completion.vaccineId === vaccineId,
    );
    const updatedCompletions = alreadyCompleted
      ? completions.filter(
          (completion) =>
            completion.childId !== child.id ||
            completion.vaccineId !== vaccineId,
        )
      : [
          ...completions,
          {
            childId: child.id,
            vaccineId,
            completedAt: new Date().toISOString(),
          },
        ];

    try {
      window.localStorage.setItem(
        "vaccinationScheduleCompletions",
        JSON.stringify(updatedCompletions),
      );
      setCompletions(updatedCompletions);
      setSaveError(null);
    } catch {
      setSaveError("تعذر حفظ حالة الجرعة. يرجى المحاولة لاحقًا.");
    }
  }

  function selectChild(childId: string) {
    try {
      window.localStorage.setItem("selectedChildId", childId);
      setSelectedChildId(childId);
      setSaveError(null);
    } catch {
      setSaveError("تعذر حفظ ملف الطفل المحدد. يرجى المحاولة لاحقًا.");
    }
  }

  const selectedChild = children.find(({ id }) => id === selectedChildId);
  const scheduledVaccines = selectedChild
    ? jordanVaccinationSchedule.map((vaccine) => {
        const completed = completions.some(
          (completion) =>
            completion.childId === selectedChild.id &&
            completion.vaccineId === vaccine.id,
        );
        return {
          vaccine,
          completed,
          status: getScheduledVaccineStatus(
            vaccine,
            selectedChild.dateOfBirth,
            completed,
          ),
          dueDate: getVaccineDueDate(
            selectedChild.dateOfBirth,
            vaccine.timing,
          ),
        };
      })
    : [];
  const vaccineGroups = scheduledVaccines.reduce<
    { ageLabel: string; vaccines: typeof scheduledVaccines }[]
  >((groups, item) => {
    const group = groups.find(
      ({ ageLabel }) => ageLabel === item.vaccine.ageLabel,
    );
    if (group) group.vaccines.push(item);
    else groups.push({ ageLabel: item.vaccine.ageLabel, vaccines: [item] });
    return groups;
  }, []);
  const completedCount = scheduledVaccines.filter(
    ({ status }) => status === "completed",
  ).length;
  const dueCount = scheduledVaccines.filter(
    ({ status }) => status === "due",
  ).length;
  const upcomingCount = scheduledVaccines.filter(
    ({ status }) => status === "upcoming",
  ).length;
  const completionPercentage = scheduledVaccines.length
    ? Math.round((completedCount / scheduledVaccines.length) * 100)
    : 0;
  const today = dayjs().startOf("day");
  const overdueVaccines = scheduledVaccines.filter(
    ({ status, dueDate }) =>
      status === "due" && dueDate?.isBefore(today, "day"),
  );
  const dueTodayVaccines = scheduledVaccines.filter(
    ({ status, dueDate }) => status === "due" && dueDate?.isSame(today, "day"),
  );
  const approachingVaccines = scheduledVaccines.filter(
    ({ status, dueDate }) =>
      status === "upcoming" &&
      dueDate !== null &&
      dueDate.diff(today, "day") <= 7,
  );

  return (
    <section className="w-full max-w-[900px] justify-self-center self-center px-6 py-12 max-[720px]:px-4">
      <header className="mb-8">
        <h1 className="m-0 text-4xl font-extrabold text-palette-ink">
          جدول المطاعيم
        </h1>
        <p className="mb-0 mt-3 text-palette-muted">
          تابع الجرعات المقررة لكل طفل وسجّل ما أخذه منها.
        </p>
      </header>

      {loadError ? (
        <p role="alert" className="text-red-600">
          {loadError}
        </p>
      ) : isLoading ? (
        <p className="text-palette-muted">جارٍ تحميل جدول المطاعيم...</p>
      ) : children.length === 0 ? (
        <div className="rounded-2xl border border-palette-border bg-white p-6">
          <p className="mb-4 text-palette-muted">
            أضف بيانات طفلك وتاريخ ميلاده لعرض جدول المطاعيم المناسب لعمره.
          </p>
          <Link
            href="/child/add"
            className="rounded-xl bg-palette-medicalTeal px-4 py-3 font-bold text-white hover:brightness-95"
          >
            أضف طفلك
          </Link>
        </div>
      ) : (
        <>
          <section className="rounded-2xl border border-palette-border bg-white p-6">
            <label
              htmlFor="vaccination-child"
              className="mb-2 block font-bold text-palette-ink"
            >
              ملف الطفل
            </label>
            <select
              id="vaccination-child"
              value={selectedChildId}
              onChange={(event) => selectChild(event.target.value)}
              className="w-full rounded-xl border border-palette-border bg-white p-3 text-palette-ink"
            >
              {children.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.name}
                </option>
              ))}
            </select>

            {selectedChild && (
              <>
                <p className="mb-0 mt-3 text-sm text-palette-muted">
                  تاريخ الميلاد:{" "}
                  {dayjs(`${selectedChild.dateOfBirth}T00:00`).format(
                    "YYYY/MM/DD",
                  )}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 max-[720px]:grid-cols-1">
                  {[
                    { label: "تم أخذها", count: completedCount },
                    { label: "لم تؤخذ بعد الموعد", count: dueCount },
                    { label: "قادمة", count: upcomingCount },
                  ].map(({ label, count }) => (
                    <div
                      key={label}
                      className="rounded-xl bg-palette-warmWhite p-4 text-center"
                    >
                      <p className="m-0 text-2xl font-extrabold text-palette-ink">
                        {count}
                      </p>
                      <p className="mb-0 mt-1 text-sm text-palette-muted">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-palette-ink">
                      نسبة إنجاز المطاعيم
                    </span>
                    <span className="font-bold text-palette-medicalTeal">
                      {completionPercentage}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="نسبة إنجاز المطاعيم"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={completionPercentage}
                    className="h-3 overflow-hidden rounded-full bg-gray-100"
                  >
                    <div
                      className="h-full rounded-full bg-palette-medicalTeal transition-[width]"
                      style={{ width: `${completionPercentage}%` }}
                    />
                  </div>
                  <p className="mb-0 mt-2 text-sm text-palette-muted">
                    {completedCount} من {scheduledVaccines.length} جرعة مسجلة
                    كمأخوذة.
                  </p>
                </div>
              </>
            )}
          </section>

          {selectedChild &&
            (overdueVaccines.length > 0 ||
              dueTodayVaccines.length > 0 ||
              approachingVaccines.length > 0) && (
              <section
                role="status"
                aria-live="polite"
                className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5"
              >
                <h2 className="m-0 text-lg font-bold text-amber-950">
                  تنبيهات المطاعيم · {selectedChild.name}
                </h2>
                {overdueVaccines.length > 0 && (
                  <div className="mt-4">
                    <h3 className="m-0 font-bold text-red-800">
                      جرعات تأخر موعدها
                    </h3>
                    <ul className="mb-0 mt-2 list-disc space-y-1 pr-5 text-red-800">
                      {overdueVaccines.map(({ vaccine, dueDate }) => (
                        <li key={vaccine.id}>
                          {vaccine.vaccine} — {vaccine.dose} · كان موعدها{" "}
                          {dueDate?.format("YYYY/MM/DD")}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {dueTodayVaccines.length > 0 && (
                  <div className="mt-4">
                    <h3 className="m-0 font-bold text-amber-950">
                      جرعات موعدها اليوم
                    </h3>
                    <ul className="mb-0 mt-2 list-disc space-y-1 pr-5 text-amber-950">
                      {dueTodayVaccines.map(({ vaccine }) => (
                        <li key={vaccine.id}>
                          {vaccine.vaccine} — {vaccine.dose}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {approachingVaccines.length > 0 && (
                  <div className="mt-4">
                    <h3 className="m-0 font-bold text-amber-950">
                      جرعات موعدها خلال 7 أيام
                    </h3>
                    <ul className="mb-0 mt-2 list-disc space-y-1 pr-5 text-amber-950">
                      {approachingVaccines.map(({ vaccine, dueDate }) => (
                        <li key={vaccine.id}>
                          {vaccine.vaccine} — {vaccine.dose} ·{" "}
                          {dueDate?.format("YYYY/MM/DD")}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

          {saveError && (
            <p role="alert" className="mt-4 text-red-600">
              {saveError}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-4">
            {vaccineGroups.map((group) => (
              <section
                key={group.ageLabel}
                className="overflow-hidden rounded-2xl border border-palette-border bg-white"
              >
                <h2 className="m-0 border-b border-palette-border bg-palette-warmWhite px-5 py-4 text-lg font-bold text-palette-ink">
                  {group.ageLabel}
                </h2>
                <ul className="m-0 list-none divide-y divide-palette-border p-0">
                  {group.vaccines.map(({ vaccine, completed, status, dueDate }) => (
                    <li
                      key={vaccine.id}
                      className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                    >
                      <div>
                        <h3 className="m-0 font-bold text-palette-ink">
                          {vaccine.vaccine}
                        </h3>
                        <p className="mb-0 mt-1 text-sm text-palette-muted">
                          {vaccine.dose}
                          {dueDate && ` · ${dueDate.format("YYYY/MM/DD")}`}
                        </p>
                        {vaccine.note && (
                          <p className="mb-0 mt-1 text-sm text-palette-muted">
                            {vaccine.note}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-bold ${statusStyles[status]}`}
                        >
                          {statusLabels[status]}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleVaccineCompletion(vaccine.id)}
                          className="rounded-lg border border-palette-medicalTeal bg-white px-3 py-2 text-sm font-bold text-palette-medicalTeal hover:bg-palette-paleSage"
                        >
                          {completed ? "إلغاء التسجيل" : "سجّل كمأخوذ"}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-amber-900">
            هذا جدول أولي للمشروع، وليس مرجعًا طبيًا معتمدًا. يجب مطابقته مع
            أحدث جدول رسمي صادر عن وزارة الصحة الأردنية قبل اعتماده. المواعيد
            المدرسية وأهلية مطعوم الجدري المائي تتطلب التحقق من المركز الصحي.
          </p>
        </>
      )}
    </section>
  );
}
