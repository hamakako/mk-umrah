import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import { HomeContinueButton } from "@/components/HomeContinueButton";
import { guideLinks, mainCards } from "@/components/nav";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(23,12,121,0.96),rgba(23,12,121,0.78)),url('/mk-logo.png')] bg-[length:cover] bg-center" />
        <div className="mx-auto grid min-h-[calc(100vh-92px)] max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-white">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/12 px-4 py-2 text-sm font-bold text-brand-teal ring-1 ring-white/18">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              بە زمانی کوردی سۆرانی · RTL
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.35] md:text-6xl">
              فێرکاری تەواوی عەمرە هەنگاو بە هەنگاو
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-white/82">
              پلاتفۆرمێکی فێرکاری بۆ گەشتیارانی کوردستان و عێراق، لە ئامادەکاری پێش گەشتەوە تا تەواف، سەعی، دوعا، چێکلیست و هەڵە باوەکان.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <HomeContinueButton />
              <Link href="/visual" className="mk-button-secondary border-white/20 bg-white/12 text-white hover:bg-white/18">
                بینینی ڕێنمایی 3D
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-white/18 bg-white/92 p-5 shadow-soft backdrop-blur">
            <img src="/mk-logo.png" alt="MK Business and Travel" className="mx-auto h-24 w-48 object-contain" />
            <div className="mt-5 rounded-lg bg-brand-cream/65 p-4">
              <p className="text-sm font-black text-brand-teal">Company branding</p>
              <h2 className="mt-1 text-2xl font-black text-brand-navy">MK Business and Travel</h2>
              <p className="mt-3 leading-7 text-brand-ink/72">Grand Swiss Hotel، Ground Floor، Pirmam</p>
              <a href="tel:07500229292" className="mt-4 inline-flex items-center gap-2 font-black text-brand-navy">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="ltr">07500229292</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black text-brand-teal">بەشە سەرەکییەکان</p>
            <h2 className="mt-2 text-3xl font-black text-brand-navy">هەموو بابەتەکان لە یەک شوێن</h2>
          </div>
          <Link href="/steps" className="mk-button-secondary gap-2">
            هەموو هەنگاوەکان
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mainCards.map((card) => (
            <Link key={card.title} href={card.href} className="mk-card group p-5 transition hover:-translate-y-1 hover:border-brand-teal">
              <h3 className="text-xl font-black text-brand-navy">{card.title}</h3>
              <p className="mt-3 min-h-14 leading-7 text-brand-ink/68">{card.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-brand-navy group-hover:text-brand-teal">
                کردنەوە
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-brand-cream/55">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black text-brand-teal">کارە خێراکان</p>
            <h2 className="mt-2 text-3xl font-black text-brand-navy">بە ئاسانی بەردەوام بە</h2>
            <p className="mt-4 leading-8 text-brand-ink/70">
              پێشکەوتنت لە ناو وێبسایتەکە هەڵدەگیرێت، بۆیە دەتوانیت دووبارە لە دوا هەنگاو دەست پێ بکەیتەوە.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {guideLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex items-center gap-4 rounded-lg border border-brand-navy/10 bg-white p-4 shadow-sm transition hover:border-brand-teal">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-teal/28 text-brand-navy">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-black text-brand-navy">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-lg border border-brand-navy/10 bg-white p-5 text-center shadow-soft">
          <p className="text-lg font-black leading-9 text-brand-navy">
            ئەم وێبسایتە تەنها بۆ فێرکارییە. بۆ بڕیار و فتوای شەرعی، پەیوەندی بە مامۆستای باوەڕپێکراو یان سەرچاوەی فەرمی بکە.
          </p>
        </div>
      </section>
    </div>
  );
}
