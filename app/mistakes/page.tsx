import mistakes from "@/content/mistakes.json";
import { TriangleAlert } from "lucide-react";
import { MistakeContent } from "@/components/types";

export default function MistakesPage() {
  const items = mistakes as MistakeContent[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">Common mistakes</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">هەڵە باوەکانی کاتی عەمرە</h1>
        <p className="mt-4 max-w-4xl leading-8 text-brand-ink/72">
          ئەم لیستە بۆ هۆشیاری و ڕێزگرتنە لە خەڵک و شوێنە پیرۆزەکان، بە تایبەتی لە کاتی قەرەباڵغی.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="mk-card p-5">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-brand-teal/25 text-brand-navy">
              <TriangleAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-black text-brand-navy">{item.title}</h2>
            <p className="mt-3 leading-8 text-brand-ink/72">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
