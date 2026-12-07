"use client";

import {
  storedGrowthRecordSchema,
  type GrowthRecord,
} from "@/lib/growthRecordSchema";
import dayjs from "dayjs";
import Link from "next/link";
import { useEffect, useState } from "react";

type StoredChild = { id: string; name: string; emojies?: string };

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

function GrowthChart({
  records,
  measurement,
  label,
  unit,
  color,
}: {
  records: GrowthRecord[];
  measurement: "height" | "weight";
  label: string;
  unit: string;
  color: string;
}) {
  const chronologicalRecords = records
    .slice()
    .sort((first, second) => first.measuredAt.localeCompare(second.measuredAt));
  const values = chronologicalRecords.map((record) => record[measurement]);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const padding = Math.max((maxValue - minValue) * 0.1, maxValue * 0.05, 0.1);
  const chartMin = Math.max(0, minValue - padding);
  const chartMax = maxValue + padding;
  const chartWidth = 320;
  const chartHeight = 120;
  const horizontalPadding = 12;
  const verticalPadding = 10;
  const points = values.map((value, index) => {
    const x =
      values.length === 1
        ? chartWidth / 2
        : horizontalPadding +
          (index / (values.length - 1)) * (chartWidth - horizontalPadding * 2);
    const y =
      chartHeight -
      verticalPadding -
      ((value - chartMin) / (chartMax - chartMin)) *
        (chartHeight - verticalPadding * 2);

    return { x, y };
  });
  const markerInterval = Math.max(1, Math.ceil(points.length / 12));
  const latestRecord = chronologicalRecords.at(-1);
  const firstDate = chronologicalRecords[0]?.measuredAt;

  return (
    <figure className="m-0 rounded-xl border border-palette-border bg-white p-3">
      <figcaption className="mb-1 flex items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-palette-ink">{label}</span>
        {latestRecord && (
          <span className="text-palette-muted">
            {latestRecord[measurement]} {unit}
          </span>
        )}
      </figcaption>
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-28 w-full"
        role="img"
        aria-label={`تغير ${label} بمرور الوقت`}
      >
        {[0, 0.5, 1].map((fraction) => {
          const y =
            verticalPadding +
            fraction * (chartHeight - verticalPadding * 2);

          return (
            <line
              key={fraction}
              x1={horizontalPadding}
              x2={chartWidth - horizontalPadding}
              y1={y}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          );
        })}
        {points.length > 1 && (
          <polyline
            points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {points.map(({ x, y }, index) =>
          index % markerInterval === 0 || index === points.length - 1 ? (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="4"
              fill={color}
              stroke="white"
              strokeWidth="2"
            />
          ) : null,
        )}
      </svg>
      {firstDate && latestRecord && (
        <div
          dir="ltr"
          className="flex justify-between text-xs text-palette-muted"
        >
          <span>{dayjs(`${firstDate}T00:00`).format("YYYY/MM/DD")}</span>
          <span>
            {dayjs(`${latestRecord.measuredAt}T00:00`).format("YYYY/MM/DD")}
          </span>
        </div>
      )}
    </figure>
  );
}

export default function GrowthPage() {
  const [children, setChildren] = useState<StoredChild[]>([]);
  const [records, setRecords] = useState<GrowthRecord[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function loadGrowthData() {
      try {
        const savedChildren = window.localStorage.getItem("child");
        const parsedChildren: unknown = savedChildren
          ? JSON.parse(savedChildren)
          : null;
        const storedChildren = Array.isArray(parsedChildren)
          ? parsedChildren.filter(isStoredChild)
          : isStoredChild(parsedChildren)
            ? [parsedChildren]
            : [];

        const savedRecords = window.localStorage.getItem("growthRecords");
        const parsedRecords: unknown = savedRecords
          ? JSON.parse(savedRecords)
          : [];

        setChildren(storedChildren);
        setRecords(storedGrowthRecordSchema.array().parse(parsedRecords));
        setLoadError(null);
      } catch {
        setLoadError("تعذر تحميل بيانات النمو. يرجى إعادة المحاولة.");
      } finally {
        setIsLoading(false);
      }
    }

    loadGrowthData();
    window.addEventListener("growth-records-updated", loadGrowthData);
    return () =>
      window.removeEventListener("growth-records-updated", loadGrowthData);
  }, []);

  return (
    <section className="w-full max-w-[720px] justify-self-center self-center px-5 py-12">
      <h1 className="m-0 text-[clamp(38px,6vw,64px)] leading-[1.25] tracking-[-1px] text-palette-ink">
        النمو
      </h1>
      <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted">
        تابع سجل قياسات الوزن والطول.
      </p>

      {loadError ? (
        <p role="alert" className="text-red-600">
          {loadError}
        </p>
      ) : isLoading ? (
        <p className="text-palette-muted">جارٍ تحميل البيانات...</p>
      ) : children.length === 0 ? (
        <div className="rounded-2xl border border-palette-border bg-white p-6">
          <p className="mb-4 text-palette-muted">
            أضف بيانات طفلك لعرض سجل النمو.
          </p>
          <Link
            href="/child/add"
            className="rounded-xl bg-palette-medicalTeal px-4 py-2 font-bold text-white hover:brightness-95"
          >
            أضف طفلًا
          </Link>
        </div>
      ) : null}

      {!isLoading && !loadError && children.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-palette-ink">
            سجل قياسات النمو
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {children.map((child) => {
              const childRecords = records
                .filter((record) => record.childId === child.id)
                .sort((first, second) =>
                  second.measuredAt.localeCompare(first.measuredAt),
                );

              return (
                <article
                  key={child.id}
                  className="flex min-h-40 flex-col rounded-2xl border border-palette-border bg-white p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-full bg-palette-paleSage text-2xl">
                      {child.emojies}
                    </span>
                    <h3 className="m-0 text-xl font-bold text-palette-ink">
                      {child.name}
                    </h3>
                  </div>

                  {childRecords.length > 0 && (
                    <div className="mt-4 flex flex-col gap-3">
                      <GrowthChart
                        records={childRecords}
                        measurement="height"
                        label="الطول"
                        unit="سم"
                        color="#0f766e"
                      />
                      <GrowthChart
                        records={childRecords}
                        measurement="weight"
                        label="الوزن"
                        unit="كجم"
                        color="#c2410c"
                      />
                    </div>
                  )}

                  {childRecords.length === 0 && (
                    <p className="mb-0 mt-4 text-palette-muted">
                      لا توجد قياسات لعرضها في المخطط بعد.
                    </p>
                  )}
                  <Link
                    href={`/child?childId=${encodeURIComponent(child.id)}`}
                    className="mt-4 rounded-xl bg-palette-medicalTeal px-4 py-2 text-center font-bold text-white hover:brightness-95"
                  >
                    تحديث الطول والوزن
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}
