import faq from "@/content/faq.json";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FAQContent } from "@/components/types";

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-12">
      <section className="mb-6 mk-card p-5">
        <p className="text-sm font-black text-brand-teal">FAQ</p>
        <h1 className="mt-2 text-3xl font-black text-brand-navy md:text-4xl">پرسیار و وەڵام</h1>
        <p className="mt-4 leading-8 text-brand-ink/72">
          وەڵامی کورتی پرسیارە باوەکان بە زمانی کوردی سۆرانی. بۆ بڕیار و فتوای شەرعی، سەرچاوەی باوەڕپێکراو بپرسە.
        </p>
      </section>
      <FAQAccordion items={faq as FAQContent[]} />
    </div>
  );
}
