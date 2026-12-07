"use client";

import Link from "next/link";
import { useLocalStorage } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";
import type { Child } from "@/lib/childSchema";

function HomeContent() {
  const [savedChildren] = useLocalStorage<
    Child | (Child | null)[] | null
  >("child", null);
  const children = savedChildren
    ? Array.isArray(savedChildren)
      ? savedChildren.filter((child): child is Child => child !== null)
      : [savedChildren]
    : [];

  if (children.length === 0) {
    return (
      <section className="w-full max-w-[720px] self-center px-[clamp(24px,8vw,96px)] py-16 max-[720px]:px-5 max-[720px]:py-12">
        <p className="mb-3 text-base font-bold text-palette-medicalTeal">
          صحتهم أمانة
        </p>
        <h1 className="m-0 text-[clamp(38px,6vw,64px)] leading-[1.25] tracking-[-1px] text-palette-ink">
          أهلًا بك في رفيق
        </h1>
        <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted">
          نرافقك لتبقى صحة طفلك بخير. ابدأ بإضافة بيانات طفلك.
        </p>
        <Link
          href="/child/add"
          className="inline-block rounded-[14px] bg-palette-medicalTeal p-3 text-[17px] font-extrabold text-white hover:brightness-95"
        >
          أضف طفلك الأول
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full max-w-[720px] self-center px-[clamp(24px,8vw,96px)] py-16 max-[720px]:px-5 max-[720px]:py-12">
      <p className="mb-3 text-base font-bold text-palette-medicalTeal">
        صحتهم أمانة
      </p>
      <h1 className="m-0 text-[clamp(38px,6vw,64px)] leading-[1.25] tracking-[-1px] text-palette-ink">
        أهلًا بعودتك إلى رفيق
      </h1>
      <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted">
        ملفات أطفالك جاهزة للمتابعة.
      </p>

      <div className="mb-6 grid gap-3">
        {children.map((child, index) => (
          <article
            key={`${child.name}-${index}`}
            className="flex items-center gap-4 rounded-2xl border border-palette-border bg-white p-4"
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-palette-paleSage text-3xl">
              {child.emojies}
            </div>
            <div>
              <h2 className="m-0 text-lg font-bold text-palette-ink">
                {child.name}
              </h2>
              <p className="mb-0 mt-1 text-sm text-palette-muted">
                {child.gender}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/child"
          className="rounded-[14px] bg-palette-medicalTeal p-3 text-[17px] font-extrabold text-white hover:brightness-95"
        >
          عرض ملفات الأطفال
        </Link>
        <Link
          href="/child/add"
          className="rounded-[14px] border border-palette-medicalTeal bg-white p-3 text-[17px] font-extrabold text-palette-medicalTeal hover:bg-palette-paleSage"
        >
          أضف طفلًا آخر
        </Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return <HomeContent />;
}
