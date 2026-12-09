import { Star, BadgeCheck } from 'lucide-react'
import { TESTIMONIALS } from '../data/testimonials'

export default function TestimonialsSection({ lang, t }) {
  return (
    <section
      id="testimonios"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-18 sm:py-22 dark:border-slate-800/80 dark:bg-[#0b110f]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.15rem] dark:text-white">
            {t.testimonials.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#f8fafc] p-6 transition-all hover:border-[#7cb342]/60 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#121c18] dark:hover:border-[#7cb342]/50"
            >
              <div>
                {/* 5-star row & impact badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-md bg-[#1e3a2f]/8 px-2.5 py-1 text-[11px] font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                    {item.metric[lang]}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  “{item.quote[lang]}”
                </blockquote>
              </div>

              {/* Author block */}
              <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {item.role[lang]} · <span className="font-medium text-slate-700 dark:text-slate-300">{item.company}</span>
                    </div>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#558b2f] dark:text-[#99c047]"
                    title={t.testimonials.verifiedLabel}
                  >
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
