import checklist from "@/content/checklist.json";
import { ChecklistPanel } from "@/components/ChecklistPanel";
import { ChecklistContent } from "@/components/types";

export default function ChecklistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">Preparation checklist</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">چێکلیستی ئامادەکاری عەمرە</h1>
        <p className="mt-4 max-w-4xl leading-8 text-brand-ink/72">
          ئەم لیستە دەتوانیت پێش گەشت تەواوی بکەیت، چاپی بکەیت یان وەک فایل دایبگریت. پێشکەوتن لەسەر ئامێرەکەت هەڵدەگیرێت.
        </p>
      </section>
      <ChecklistPanel items={checklist as ChecklistContent[]} />
    </div>
  );
}
