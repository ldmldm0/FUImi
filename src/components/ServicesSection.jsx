import { useState } from 'react'
import {
  MessagesSquare,
  Bot,
  AudioWaveform,
  Target,
  Workflow,
  Headset,
  Megaphone,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { SERVICES, SERVICE_CATEGORIES } from '../data/services'

const ICON_MAP = {
  messages: MessagesSquare,
  bot: Bot,
  audio: AudioWaveform,
  target: Target,
  workflow: Workflow,
  headset: Headset,
  megaphone: Megaphone,
}

export default function ServicesSection({ lang, t, onSelectService, onAskAi }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory)

  return (
    <section
      id="soluciones"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white pt-14 pb-18 sm:pt-16 sm:pb-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Centered section header matching Call Center & Respaldo Comprobado */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#558b2f] sm:text-[13px] dark:text-[#99c047]">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.45rem] dark:text-white">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
            {t.services.subtitle}
          </p>

          {/* Centered clean category filter */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#1e3a2f] text-white shadow-xs dark:bg-[#7cb342] dark:text-[#0b110f]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Service cards grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || MessagesSquare
            const isFullWidthLast =
              activeCategory === 'all' && index === filtered.length - 1 && filtered.length % 3 === 1

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#f8fafc] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/70 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#121c18] dark:hover:border-[#7cb342]/60 dark:hover:bg-[#16231e] ${
                  isFullWidthLast ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10' : ''
                }`}
              >
                <div className={isFullWidthLast ? 'lg:flex-1' : ''}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                      {service.badge[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {service.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.shortDesc[lang]}
                  </p>

                  <ul
                    className={`mt-4 space-y-2 ${
                      isFullWidthLast ? 'lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0' : ''
                    }`}
                  >
                    {service.previewBullets[lang].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[13px] leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7cb342]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card actions: Ver más + Consultar con IA */}
                <div
                  className={`mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80 ${
                    isFullWidthLast
                      ? 'lg:mt-0 lg:w-64 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    id={`service-more-${service.id}`}
                    onClick={() => onSelectService(service)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047] dark:hover:bg-slate-800"
                  >
                    <span>{t.services.viewMore}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    id={`service-ai-${service.id}`}
                    onClick={() =>
                      onAskAi({
                        service: service.title[lang],
                        section: service.title[lang],
                        proactiveMessage:
                          lang === 'es'
                            ? `Veo que te interesa ${service.title.es}. ¿Te gustaría conocer cómo implementarlo en tu operación y ver una estimación a la medida?`
                            : `I see you are interested in ${service.title.en}. Would you like to see how we deploy it for your team and review a tailored estimate?`,
                      })
                    }
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.services.askAi}</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
