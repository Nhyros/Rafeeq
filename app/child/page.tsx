'use client';
import { useLocalStorage } from "@uidotdev/usehooks";
import type { Child } from '@/lib/childSchema';

export default function ChildPage() {

  const [child] = useLocalStorage<Child | null>("child", null);

  return (
    <section className="max-w-[720px] self-center px-[clamp(24px,8vw,96px)] py-16 max-[720px]:min-h-[360px] max-[720px]:px-5 max-[720px]:py-12">
      
    </section>
  );

}