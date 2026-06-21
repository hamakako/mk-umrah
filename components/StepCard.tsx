import { AlertTriangle, CheckCircle2, MessageCircleHeart } from "lucide-react";
import { StepContent } from "@/components/types";

export function StepCard({ step }: { step: StepContent }) {
  return (
    <article className="mk-card overflow-hidden">
      <div className="border-b border-brand-navy/10 bg-brand-cream/35 p-5">
        <p className="text-sm font-black text-brand-teal">هەنگاوی {step.id}</p>
        <h2 className="mt-2 text-2xl font-black text-brand-navy md:text-3xl">{step.title}</h2>
        <p className="mt-4 leading-8 text-brand-ink/78">{step.explanation}</p>
      </div>

      <div className="grid gap-4 p-5 lg:grid-cols-3">
        <section className="rounded-lg bg-brand-navy p-4 text-white">
          <div className="mb-3 flex items-center gap-2 font-black">
            <MessageCircleHeart className="h-5 w-5 text-brand-teal" aria-hidden="true" />
            چی بڵێم / دوعا
          </div>
          <p className="leading-8">{step.say}</p>
        </section>

        <section className="rounded-lg border border-brand-navy/10 bg-white p-4">
          <div className="mb-3 flex items-center gap-2 font-black text-brand-navy">
            <CheckCircle2 className="h-5 w-5 text-brand-teal" aria-hidden="true" />
            تێبینی گرنگ
          </div>
          <ul className="space-y-3 text-sm leading-7 text-brand-ink/75">
            {step.notes.map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-red-100 bg-red-50 p-4">
          <div className="mb-3 flex items-center gap-2 font-black text-red-900">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            هەڵە باوەکان
          </div>
          <ul className="space-y-3 text-sm leading-7 text-red-950/75">
            {step.mistakes.map((mistake) => (
              <li key={mistake}>• {mistake}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
