"use client";

import { useEffect, useMemo, useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";

export function RoundChecklist({
  storageKey,
  count,
  labels,
  title,
  completeText
}: {
  storageKey: string;
  count: number;
  labels: string[];
  title: string;
  completeText: string;
}) {
  const [completed, setCompleted] = useState<number[]>([]);
  const progress = useMemo(() => (completed.length / count) * 100, [completed.length, count]);

  useEffect(() => {
    const load = () => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        setCompleted(saved ? JSON.parse(saved) : []);
      } catch {
        setCompleted([]);
      }
    };
    load();
    window.addEventListener("mk-progress-reset", load);
    return () => window.removeEventListener("mk-progress-reset", load);
  }, [storageKey]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  function toggle(round: number) {
    setCompleted((current) =>
      current.includes(round) ? current.filter((item) => item !== round) : [...current, round].sort((a, b) => a - b)
    );
  }

  return (
    <section className="mk-card p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-black text-brand-teal">{title}</p>
          <h2 className="mt-1 text-2xl font-black text-brand-navy">
            {completed.length} لە {count} تەواو بوو
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setCompleted([])}
          className="mk-button-secondary"
        >
          دەستپێکردنەوە
        </button>
      </div>

      <ProgressBar value={progress} label="پێشکەوتنی هەژمار" />

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }, (_, index) => {
          const round = index + 1;
          const checked = completed.includes(round);
          return (
            <button
              key={round}
              type="button"
              onClick={() => toggle(round)}
              className={`focus-ring rounded-lg border p-4 text-right transition ${
                checked
                  ? "border-brand-navy bg-brand-navy text-white"
                  : "border-brand-navy/10 bg-white text-brand-ink hover:border-brand-teal"
              }`}
            >
              <span className="block text-sm font-black opacity-75">{labels[index] ?? `جار ${round}`}</span>
              <span className="mt-2 block text-lg font-black">
                {checked ? completeText : "کرته بکە بۆ تەواوکردن"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
