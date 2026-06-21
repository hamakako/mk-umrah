"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { navItems } from "@/components/nav";

const fontSizes = [
  { id: "small", label: "بچووک" },
  { id: "normal", label: "ئاسایی" },
  { id: "large", label: "گەورە" }
] as const;

type FontSize = (typeof fontSizes)[number]["id"];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [fontSize, setFontSize] = useState<FontSize>("normal");

  useEffect(() => {
    const saved = window.localStorage.getItem("mk-font-size") as FontSize | null;
    if (saved && fontSizes.some((size) => size.id === saved)) {
      setFontSize(saved);
    }
  }, []);

  useEffect(() => {
    document.body.classList.remove("font-size-small", "font-size-normal", "font-size-large");
    document.body.classList.add(`font-size-${fontSize}`);
    window.localStorage.setItem("mk-font-size", fontSize);
  }, [fontSize]);

  function resetProgress() {
    const keys = [
      "mk-completed-steps",
      "mk-last-step",
      "mk-tawaf-rounds",
      "mk-sai-trips",
      "mk-checklist"
    ];
    keys.forEach((key) => window.localStorage.removeItem(key));
    window.dispatchEvent(new Event("mk-progress-reset"));
  }

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      <header className="sticky top-0 z-40 border-b border-brand-navy/10 bg-white/92 shadow-sm backdrop-blur no-print">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="focus-ring rounded-lg bg-white p-2" aria-label="MK Business and Travel">
              <img
                src="/mk-logo.png"
                alt="MK Business and Travel"
                className="h-11 w-24 object-contain"
              />
            </Link>
            <div>
              <p className="text-base font-black text-brand-navy">MK Business and Travel</p>
              <p className="text-xs leading-5 text-brand-ink/65">
                Grand Swiss Hotel، Ground Floor، Pirmam · <span className="ltr inline-block">07500229292</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="hidden items-center gap-1 xl:flex" aria-label="سەرەکی">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`focus-ring inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${
                      isActive
                        ? "bg-brand-navy text-white"
                        : "text-brand-navy hover:bg-brand-cream/55"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <label className="flex items-center gap-2 rounded-lg border border-brand-navy/10 bg-brand-mist px-3 py-2 text-xs font-bold text-brand-navy">
              قەبارەی نووسین
              <select
                value={fontSize}
                onChange={(event) => setFontSize(event.target.value as FontSize)}
                className="focus-ring rounded-md border border-brand-navy/10 bg-white px-2 py-1 text-brand-ink"
              >
                {fontSizes.map((size) => (
                  <option key={size.id} value={size.id}>
                    {size.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={resetProgress}
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-brand-navy/10 bg-white px-3 py-2 text-xs font-bold text-brand-navy transition hover:bg-brand-cream/55"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              پاککردنەوەی پێشکەوتن
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-brand-navy/10 bg-brand-navy text-white no-print">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <img src="/mk-logo.png" alt="" className="mb-4 h-12 w-28 rounded bg-white object-contain p-2" />
            <h2 className="text-xl font-black">MK Business and Travel</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/75">
              فێرکاری عەمرە بە زمانی کوردی سۆرانی بۆ گەشتیارانی کوردستان و عێراق.
            </p>
          </div>
          <address className="not-italic text-sm leading-8 text-white/80">
            <p>ناونیشان: Grand Swiss Hotel، Ground Floor، Pirmam</p>
            <p>ژمارەی پەیوەندی: <span className="ltr inline-block">07500229292</span></p>
          </address>
        </div>
      </footer>

      <MobileBottomNav />
    </div>
  );
}
