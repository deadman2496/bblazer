// src/components/site/section-tabs.tsx
"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { cn } from "@/components/ui/cn";

// type Item = { href: `#${string}`; label: string };
// export default function SectionTabs({ items, offset = 80 }: { items: Item[]; offset?: number }) {
//   const [active, setActive] = useState<string>(items[0]?.href ?? "");

//   useEffect(() => {
//     const ids = items.map(i => i.href.slice(1));
//     const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
//     const obs = new IntersectionObserver(
//       (entries) => {
//         const visible = entries
//           .filter(e => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
//         if (visible[0]) setActive(`#${visible[0].target.id}`);
//       },
//       { rootMargin: `-${offset + 1}px 0px -60% 0px`, threshold: [0.1, 0.25, 0.5] }
//     );
//     els.forEach(el => obs.observe(el));
//     return () => obs.disconnect();
//   }, [items, offset]);

//   // Smooth in-page scroll
//   useEffect(() => {
//     const onClick = (e: Event) => {
//       const a = e.target as HTMLElement;
//       const link = a.closest("a[href^='#']") as HTMLAnchorElement | null;
//       if (!link) return;
//       const id = link.hash.slice(1);
//       const el = document.getElementById(id);
//       if (!el) return;
//       e.preventDefault();
//       const top = el.getBoundingClientRect().top + window.scrollY - offset;
//       window.scrollTo({ top, behavior: "smooth" });
//     };
//     document.addEventListener("click", onClick);
//     return () => document.removeEventListener("click", onClick);
//   }, [offset]);

//   return (
//     <div className="sticky top-16 z-40 border-b bg-[color:var(--tab-bg,transparent)]/80 backdrop-blur">
//       <nav className="container -mx-4 overflow-x-auto px-4">
//         <ul className="flex gap-2 py-3">
//           {items.map((i) => (
//             <li key={i.href}>
//               <Link
//                 href={i.href}
//                 className={cn(
//                   "whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors",
//                   "border",
//                   active === i.href
//                     ? "bg-white/10 border-white/30"
//                     : "hover:bg-white/5 border-white/20"
//                 )}
//                 aria-current={active === i.href ? "page" : undefined}
//               >
//                 {i.label}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   );
// }

type Tab = { key: string; label: string };

export default function SectionTabs({
  tabs,
  className,
  stickyTop = 64
}: {
  tabs: Tab[];
  className?: string;
  stickyTop?: number;
}) {
  const search = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const view = search.get("view") ?? tabs[0]?.key ?? "";
  const items = useMemo(() => tabs, [tabs]);

  const pushView = (key: string) => {
    const params = new URLSearchParams(search);
    params.set("view", key);
    // “Separate page” feel: jump to top and swap content
    router.push(`${pathname}?${params.toString()}`, { scroll: true });
  };

  return (
    <div className={cn("z-40 border-b bg-black/5 backdrop-blur", "sticky", className)}>
      <nav className="container">
        {/* centered row that scrolls if too long */}
        <ul className="mx-auto hidden max-w-[880px] items-center justify-center gap-2 py-3 md:flex">
          {items.map((t) => {
            const active = view === t.key;
            return (
              <li key={t.key}>
                <button
                  onClick={() => pushView(t.key)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-5 py-2 text-sm transition-colors",
                    active
                      ? "bg-white/10 border-white/30"
                      : "hover:bg-white/5 border-white/20"
                  )}
                >
                  {t.label}
                </button>
              </li>
            );
          })}
        </ul>
          <div className="md:hidden py-3">
          <label className="sr-only" htmlFor="section-picker">Section</label>
          <select
            id="section-picker"
            className="w-full rounded-xl border bg-transparent px-3 py-2 text-sm"
            value={view}
            onChange={(e) => pushView(e.target.value)}
          >
            {items.map((t) => (
              <option key={t.key} value={t.key}>{t.label}</option>
            ))}
          </select>
        </div>
      </nav>
    </div>
  );
}
