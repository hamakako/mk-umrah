"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DuaCard } from "@/components/DuaCard";
import { DuaContent } from "@/components/types";

const categories = ["هەموو", "تەلبیە", "تەواف", "سەعی", "زەمزەم", "دوعای گشتی"];

export function DuaSearch({ duas }: { duas: DuaContent[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("هەموو");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return duas.filter((dua) => {
      const matchesCategory = category === "هەموو" || dua.category === category;
      const text = `${dua.title} ${dua.arabic} ${dua.kurdish} ${dua.transliteration}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || text.includes(normalizedQuery));
    });
  }, [category, duas, query]);

  return (
    <div>
      <section className="mk-card mb-6 p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">گەڕان لە دوعاکان</span>
            <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-navy/50" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="گەڕان بە کوردی، عەرەبی یان transliteration"
              className="focus-ring w-full rounded-lg border border-brand-navy/10 bg-white py-4 pr-12 pl-4 text-brand-ink placeholder:text-brand-ink/40"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`focus-ring rounded-lg px-4 py-3 text-sm font-black transition ${
                  category === item ? "bg-brand-navy text-white" : "bg-brand-cream/50 text-brand-navy hover:bg-brand-teal/30"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filtered.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((dua) => (
            <DuaCard key={dua.id} dua={dua} />
          ))}
        </div>
      ) : (
        <p className="mk-card p-8 text-center font-bold text-brand-ink/65">هیچ دوعایەک بەم گەڕانە نەدۆزرایەوە.</p>
      )}
    </div>
  );
}
