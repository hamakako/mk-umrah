import { AlertTriangle } from "lucide-react";
import { TawafCounter } from "@/components/TawafCounter";

export default function TawafPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">Tawaf guide</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">ڕێنمایی تەواف</h1>
        <p className="mt-4 max-w-4xl leading-8 text-brand-ink/72">
          تەواف حەوت خولە بە دەوری کەعبە، کە کەعبە لە لای چەپت دەبێت. ئەم چێکلیستە بۆ فێربوون و هەژماری کاتی مەشقە، نەک بۆ جێگرتنەوەی ڕێنمایی فەرمی.
        </p>
      </section>

      <TawafCounter />

      <section className="mt-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-950">
        <AlertTriangle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
        <p className="font-bold leading-8">
          ئاگاداری: ئەمە تەنها بۆ فێرکارییە. لە مەسجیدی حەرامدا شوێن و ئاراستە و ڕێنماییە فەرمییەکان پەیڕەو بکە.
        </p>
      </section>
    </div>
  );
}
