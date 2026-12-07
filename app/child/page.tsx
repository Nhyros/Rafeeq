"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocalStorage } from "@uidotdev/usehooks";
import dayjs from "dayjs";
import type { Child } from "@/lib/childSchema";

function getAge(dateOfBirth: string) {
  return dayjs().diff(dayjs(`${dateOfBirth}T00:00`), "year");
}

function ViewProfile({
  child,
  onBack,
}: {
  child: Child;
  onBack: () => void;
}) {
  const details = [
    {
      label: "العمر",
      value: child.dateOfBirth
        ? `${getAge(child.dateOfBirth)} سنة`
        : "غير محدد",
      editable: false,
    },
    { label: "الطول", value: `${child.height} سم`, editable: true },
    { label: "الوزن", value: `${child.weight} كجم`, editable: true },
  ];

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
          {details.map(({ label, value, editable }) => (
            <div key={label} className="rounded-2xl bg-palette-warmWhite p-4">
              <p className="m-0 text-sm text-palette-muted">{label}</p>
              <p className="mb-3 mt-2 text-xl font-bold text-palette-ink">
                {value}
              </p>
              {editable && (
                <button type="button" className="w-full">
                  حدث {label}
                </button>
              )}
            </div>
          ))}
        </div>

      </article>
    </section>
  );
}

function ChildList() {
  const [savedChildren, setSavedChildren] = useLocalStorage<
    Child | (Child | null)[] | null
  >("child", null);
  const [viewProfileIndex, setViewProfileIndex] = useState<number | null>(null);
  const [dismissSingleProfile, setDismissSingleProfile] = useState(false);

  const children = savedChildren
    ? Array.isArray(savedChildren)
      ? savedChildren.filter((child): child is Child => child !== null)
      : [savedChildren]
    : [];

  function deleteProfile(index: number) {
    const remainingChildren = children.filter(
      (_, childIndex) => childIndex !== index,
    );
    setSavedChildren(remainingChildren.length ? remainingChildren : null);
  }

  const profileIndex =
    viewProfileIndex ??
    (!dismissSingleProfile && children.length === 1 ? 0 : null);
  const profileToShow =
    profileIndex === null ? null : children[profileIndex] ?? null;

  if (profileToShow !== null) {
    return (
      <ViewProfile
        child={profileToShow}
        onBack={() => {
          setViewProfileIndex(null);
          setDismissSingleProfile(true);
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

  return <ChildList />;
}