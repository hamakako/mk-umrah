import { SaiCounter } from "@/components/SaiCounter";
import { SaiMap } from "@/components/SaiMap";

export default function SaiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">Sa’i guide</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">ڕێنمایی سەعی نێوان سەفا و مەروا</h1>
        <p className="mt-4 max-w-4xl leading-8 text-brand-ink/72">
          سەعی لە سەفا دەست پێ دەکات، جار بە جار نێوان سەفا و مەروا دەڕۆیت تا حەوت جار تەواو دەبێت. لە کاتی گوماندا لە کاروان یان کارمەندی فەرمی پرسیار بکە.
        </p>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SaiCounter />
        <SaiMap />
      </div>
    </div>
  );
}
