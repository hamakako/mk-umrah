import { Info } from "lucide-react";
import { FallbackMap2D } from "@/components/FallbackMap2D";
import { ThreeDGuide } from "@/components/ThreeDGuide";

export default function VisualPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="mk-card p-5">
          <p className="text-sm font-black text-brand-teal">3D / Visual guide</p>
          <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">ڕێنمایی بینراوی تەواف</h1>
          <p className="mt-4 leading-8 text-brand-ink/72">
            ئەم مۆدێلە فێرکارییە و واقیعی یان فەرمی نییە. بۆ تێگەیشتنی بنەڕەتی لە شوێنی کەعبە، ڕێگای تەواف و نیشانە گرنگەکان دروست کراوە.
          </p>
        </div>
        <aside className="mk-card flex items-start gap-3 p-5">
          <Info className="mt-1 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />
          <p className="text-sm font-bold leading-7 text-brand-ink/70">
            لە شوێنی ڕاستەقینەدا هەمیشە ڕێنمایی کارمەندانی فەرمی و ڕێکخستنی جەماوەر جێبەجێ بکە.
          </p>
        </aside>
      </section>

      <ThreeDGuide />

      <section className="mt-6">
        <FallbackMap2D />
      </section>
    </div>
  );
}
