"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Baby, BookOpen, Home, Syringe, TrendingUp } from "lucide-react";

const links = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/child", label: "ملف الطفل", icon: Baby },
  { href: "/vaccinations", label: "التطعيمات", icon: Syringe },
  { href: "/growth", label: "النمو", icon: TrendingUp },
  { href: "/health-guide", label: "التثقيف الصحي", icon: BookOpen },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="h-full border-l border-palette-border bg-white px-4 py-6 max-[720px]:border-b max-[720px]:border-l-0 max-[720px]:px-3 max-[720px]:py-2"
      aria-label="القائمة الرئيسية"
    >
      <p className="mb-3 mt-0 px-3 text-xs font-bold text-palette-muted max-[720px]:hidden">
        القائمة
      </p>
      <nav className="grid gap-1.5 max-[720px]:flex max-[720px]:gap-1 max-[720px]:overflow-x-auto">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] text-palette-muted no-underline transition hover:bg-palette-warmWhite aria-[current=page]:bg-palette-softSage aria-[current=page]:font-bold aria-[current=page]:text-palette-ink max-[720px]:shrink-0 max-[720px]:py-2 max-[720px]:whitespace-nowrap"
            >
              <link.icon size={18} aria-hidden="true" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
