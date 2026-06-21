import { DuaContent } from "@/components/types";

export function DuaCard({ dua }: { dua: DuaContent }) {
  return (
    <article className="mk-card p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-black text-brand-navy">{dua.title}</h2>
        <span className="rounded-full bg-brand-teal/30 px-3 py-1 text-xs font-black text-brand-navy">
          {dua.category}
        </span>
      </div>
      <p className="rounded-lg bg-brand-cream/45 p-4 text-xl leading-10 text-brand-navy">{dua.arabic}</p>
      <p className="mt-4 leading-8 text-brand-ink/75">{dua.kurdish}</p>
      <p className="ltr mt-4 rounded-lg border border-brand-navy/10 bg-white px-4 py-3 text-left text-sm leading-7 text-brand-ink/65">
        {dua.transliteration}
      </p>
    </article>
  );
}
