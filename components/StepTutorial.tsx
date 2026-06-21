"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { ProgressBar } from "@/components/ProgressBar";
import { StepCard } from "@/components/StepCard";
import { StepContent } from "@/components/types";

export function StepTutorial({ steps }: { steps: StepContent[] }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completed, setCompleted] = useState<number[]>([]);
  const step = steps.find((item) => item.id === currentStep) ?? steps[0];

  const progress = useMemo(() => (completed.length / steps.length) * 100, [completed.length, steps.length]);
  const isCompleted = completed.includes(step.id);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = Number(params.get("step"));
    const saved = Number(window.localStorage.getItem("mk-last-step"));
    const initial = Number.isFinite(requested) && requested >= 1 ? requested : saved;
    if (Number.isFinite(initial) && initial >= 1 && initial <= steps.length) {
      setCurrentStep(initial);
    }

    const load = () => {
      try {
        const savedCompleted = window.localStorage.getItem("mk-completed-steps");
        setCompleted(savedCompleted ? JSON.parse(savedCompleted) : []);
      } catch {
        setCompleted([]);
      }
    };
    load();
    window.addEventListener("mk-progress-reset", load);
    return () => window.removeEventListener("mk-progress-reset", load);
  }, [steps.length]);

  useEffect(() => {
    window.localStorage.setItem("mk-last-step", String(currentStep));
    window.history.replaceState(null, "", `/steps?step=${currentStep}`);
  }, [currentStep]);

  useEffect(() => {
    window.localStorage.setItem("mk-completed-steps", JSON.stringify(completed));
  }, [completed]);

  function markCompleted() {
    setCompleted((current) => (current.includes(step.id) ? current : [...current, step.id].sort((a, b) => a - b)));
  }

  function goToStep(nextStep: number) {
    const safeStep = Math.max(1, Math.min(steps.length, nextStep));
    setCurrentStep(safeStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_320px]">
        <section className="mk-card p-5">
          <p className="text-sm font-black text-brand-teal">Umrah Step by Step Guide</p>
          <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">فێرکاری هەنگاو بە هەنگاو</h1>
          <p className="mt-4 leading-8 text-brand-ink/72">
            هەر هەنگاوێک بخوێنەوە، تێبینی و هەڵە باوەکان ببینە، پاشان وەک تەواو نیشانی بکە.
          </p>
        </section>
        <section className="mk-card p-5">
          <ProgressBar value={progress} label="پێشکەوتنی گشتی" />
          <p className="mt-4 text-sm font-bold text-brand-ink/65">
            {completed.length} لە {steps.length} هەنگاو تەواو کراوە.
          </p>
        </section>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2 no-print" aria-label="هەنگاوەکان">
        {steps.map((item) => {
          const active = item.id === step.id;
          const done = completed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goToStep(item.id)}
              className={`focus-ring flex h-12 min-w-12 items-center justify-center rounded-lg border px-4 text-sm font-black transition ${
                active
                  ? "border-brand-navy bg-brand-navy text-white"
                  : done
                    ? "border-brand-teal bg-brand-teal/25 text-brand-navy"
                    : "border-brand-navy/10 bg-white text-brand-navy hover:border-brand-teal"
              }`}
              aria-label={`هەنگاوی ${item.id}`}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      <StepCard step={step} />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={() => goToStep(step.id - 1)}
          disabled={step.id === 1}
          className="mk-button-secondary gap-2 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          پێشوو
        </button>

        <button
          type="button"
          onClick={markCompleted}
          className={`focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold shadow-soft transition ${
            isCompleted
              ? "bg-brand-teal text-brand-navy"
              : "bg-brand-navy text-white hover:-translate-y-0.5 hover:bg-brand-navy/90"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? "نیشان کراوە وەک تەواو" : "ئەم هەنگاوە تەواوە"}
        </button>

        <button
          type="button"
          onClick={() => goToStep(step.id + 1)}
          disabled={step.id === steps.length}
          className="mk-button gap-2 disabled:cursor-not-allowed disabled:opacity-45"
        >
          دواتر
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
