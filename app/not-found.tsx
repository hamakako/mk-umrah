import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="mb-3 text-sm font-bold text-brand-teal">404</p>
      <h1 className="text-3xl font-black text-brand-navy">ئەم لاپەڕەیە نەدۆزرایەوە</h1>
      <p className="mt-4 text-brand-ink/70">لەوانەیە لینکەکە گۆڕابێت یان لاپەڕەکە بەردەست نەبێت.</p>
      <Link href="/" className="mk-button mt-8">
        گەڕانەوە بۆ سەرەتا
      </Link>
    </section>
  );
}
