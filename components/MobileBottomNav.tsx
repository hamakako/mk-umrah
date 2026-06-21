"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNavItems } from "@/components/nav";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-navy/10 bg-white/95 px-2 py-2 shadow-[0_-12px_32px_rgba(23,12,121,0.12)] backdrop-blur xl:hidden no-print"
      aria-label="مۆبایل"
    >
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[11px] font-bold transition ${
                isActive ? "bg-brand-navy text-white" : "text-brand-navy hover:bg-brand-cream/60"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
