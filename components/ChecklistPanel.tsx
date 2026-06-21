"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";
import { ChecklistItem } from "@/components/ChecklistItem";
import { ProgressBar } from "@/components/ProgressBar";
import { ChecklistContent } from "@/components/types";

export function ChecklistPanel({ items }: { items: ChecklistContent[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const completedCount = useMemo(() => items.filter((item) => checked[item.id]).length, [checked, items]);
  const progress = (completedCount / items.length) * 100;

  useEffect(() => {
    const load = () => {
      try {
        const saved = window.localStorage.getItem("mk-checklist");
        setChecked(saved ? JSON.parse(saved) : {});
      } catch {
        setChecked({});
      }
    };
    load();
    window.addEventListener("mk-progress-reset", load);
    return () => window.removeEventListener("mk-progress-reset", load);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("mk-checklist", JSON.stringify(checked));
  }, [checked]);

  function toggle(id: string, value: boolean) {
    setChecked((current) => ({ ...current, [id]: value }));
  }

  function downloadChecklist() {
    const lines = items.map((item) => `${checked[item.id] ? "[x]" : "[ ]"} ${item.label}`);
    const blob = new Blob(
      [
        "MK Business and Travel - Umrah Checklist\n",
        "Grand Swiss Hotel, Ground Floor, Pirmam\n",
        "Phone: 07500229292\n\n",
        ...lines.map((line) => `${line}\n`)
      ],
      { type: "text/plain;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mk-umrah-checklist.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="mk-card h-fit p-5">
        <ProgressBar value={progress} label="ئامادەکاری" />
        <p className="mt-4 text-sm font-bold leading-7 text-brand-ink/68">
          {completedCount} لە {items.length} شت ئامادە کراوە.
        </p>
        <div className="mt-5 grid gap-3 no-print">
          <button type="button" onClick={() => window.print()} className="mk-button gap-2">
            <Printer className="h-4 w-4" aria-hidden="true" />
            چاپکردن
          </button>
          <button type="button" onClick={downloadChecklist} className="mk-button-secondary gap-2">
            <Download className="h-4 w-4" aria-hidden="true" />
            داگرتنی چێکلیست
          </button>
        </div>
      </aside>

      <section className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <ChecklistItem
            key={item.id}
            label={item.label}
            checked={Boolean(checked[item.id])}
            onChange={(value) => toggle(item.id, value)}
          />
        ))}
      </section>
    </div>
  );
}
