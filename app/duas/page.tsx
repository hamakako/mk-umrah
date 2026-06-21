import duas from "@/content/duas.json";
import { DuaSearch } from "@/components/DuaSearch";
import { DuaContent } from "@/components/types";

export default function DuasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">Dua library</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">دوعاکانی عەمرە</h1>
        <p className="mt-4 max-w-4xl leading-8 text-brand-ink/72">
          دوعاکان بە عەرەبی، واتای کوردی سۆرانی و transliteration. دەتوانیت بگەڕێیت یان بە پۆلێن فلتەری بکەیت.
        </p>
      </section>
      <DuaSearch duas={duas as DuaContent[]} />
    </div>
  );
}
