"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ShoppingBag, User, Menu } from "lucide-react";
import { cn } from "@/components/ui/cn";

type Tab = { key: string; label: string};

export default function Navbar({
  tabs,
  logo,
  cartCount = 0,
  sticky = true,        // stick both rows to the top while scrolling
  headerHeight = 64,    // px height of the top row (controls the second row offset)
  className,
}: {
  tabs: Tab[];
  logo?: React.ReactNode;
  cartCount?: number;
  sticky?: boolean;
  headerHeight?: number;
  className?: string;
}) {
  const search = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const view = search.get("view") ?? tabs[0]?.key ?? "";
  const items = useMemo(() => tabs, [tabs]);

  const pushView = (key: string) => {
    const params = new URLSearchParams(search);
    params.set("view", key);
    // router.push(`${pathname}?${params.toString()}`, { scroll: true });
    router.push(`/?${params.toString()}`, { scroll: true });
  };

  return (
    <header className={cn("z-50", sticky && "sticky top-0", className)}>
      {/* Row 1: logo + actions */}
      <div
        className={cn(
          "border-b bg-white/60 backdrop-blur dark:bg-black/40"
        )}
        style={{ height: headerHeight }}
      >
        <div className="container flex h-full items-center justify-between">
          {/* Left: mobile menu placeholder (you can wire a drawer later) */}
          <button className="md:hidden rounded-full p-2 hover:bg-white/40 dark:hover:bg-white/10" aria-label="Menu">
            <Menu className="size-5" />
          </button>

          {/* Center: Logo slot */}
          {/* <div className="flex flex-1 items-center justify-center md:justify-start">
            {logo ?? (
              <Link href="/" className="font-serif text-xl font-extrabold tracking-wide">
                Your Logo
              </Link>
            )}
          </div> */}
          <div className="flex flex-1 items-center justify-center md:justify-start">
  <Link
    href="/"
    // clearing ?view when users are mid-state (client-side)
    onClick={(e) => {
      // let Next handle the push; no need to preventDefault
      // server-side link to "/" naturally drops search params
    }}
    className="font-serif text-xl font-extrabold tracking-wide"
    aria-label="Home"
  >
    Bougie Blazer
  </Link>
</div>

          {/* Right: Auth + Cart */}
          <div className="flex flex-1 items-center justify-end gap-2">
            <Link
              href="/account"
              className="hidden rounded-full px-3 py-2 text-sm hover:bg-white/40 dark:hover:bg-white/10 md:inline-flex"
            >
              <User className="mr-2 size-4" />
              Sign in / Sign up
            </Link>

            <Link href="/cart" className="relative rounded-full p-2 hover:bg-white/40 dark:hover:bg-white/10" aria-label="Cart">
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex min-w-[18px] translate-x-1/4 -translate-y-1/4 items-center justify-center rounded-full bg-black px-1 text-[11px] font-medium text-white dark:bg-white dark:text-black">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Row 2: centered tabs (sticky under Row 1) */}
      <div
        className={cn(
          "border-b bg-white/60 backdrop-blur dark:bg-black/40"
        )}
        style={sticky ? { position: "sticky" as const, top: headerHeight } : undefined}
      >
        <nav className="container">
          {/* Desktop/tablet landscape: centered pill nav */}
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
                        ? "bg-black/10 border-black/20 dark:bg-white/10 dark:border-white/30"
                        : "hover:bg-black/5 border-black/10 dark:hover:bg-white/5 dark:border-white/20"
                    )}
                  >
                    {t.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile: compact select as the nav */}
          <div className="md:hidden py-3">
            <label htmlFor="section-picker" className="sr-only">Section</label>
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
    </header>
  );
}