import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function Hero({ t, lang, onOpenContact, onAskAi }) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-18 lg:px-6 lg:py-22">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {t.hero.eyebrow}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900 sm:text-4xl lg:text-[2.85rem] dark:text-white">
              {t.hero.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
              {t.hero.subtitle}
            </p>
            {t.hero.subtitleSecondary && (
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-[15px] dark:text-slate-400">
                {t.hero.subtitleSecondary}
              </p>
            )}

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                id="hero-demo-btn"
                onClick={() => onOpenContact('')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <span>{t.hero.ctaDemo}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                id="hero-ai-btn"
                onClick={() =>
                  onAskAi({
                    service: 'Portafolio Fiumi Connect',
                    section: 'Hero / Inicio',
                    proactiveMessage:
                      lang === 'es'
                        ? '¡Hola! Veo que estás explorando Fiumi Connect. ¿Qué solución te interesa potenciar hoy: Call Center, Chat Multiagente, Chatbots 24/7, Llamadas con IA, Prospekta B2B, CRM personalizado o Apps y Sitios Web?'
                        : 'Hello! I see you are exploring Fiumi Connect. Which solution would you like to power up today: Call Center, Multi-Agent Chat, 24/7 Chatbots, Voice AI, Prospekta B2B, Custom CRM, or Web Apps & Sites?',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-[#99c047] dark:hover:bg-slate-800"
              >
                <Sparkles className="h-4 w-4 text-[#7cb342]" />
                <span>{t.hero.ctaAi}</span>
              </button>
            </div>

            {/* Clean KPI row */}
            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-4 dark:border-slate-800">
              {t.hero.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl font-extrabold tracking-tight text-[#1e3a2f] dark:text-[#99c047]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right corporate visual panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#1e3a2f] text-white shadow-xl dark:border-slate-800 dark:bg-[#121f1a]">
              {/* Real photography top banner */}
              <div className="relative h-44 w-full overflow-hidden sm:h-48">
                <img
                  src="./images/media/about-image.jpg"
                  alt="Operación corporativa B2B de Fiumi Connect"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a2f] via-[#1e3a2f]/40 to-transparent dark:from-[#121f1a]" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#99c047]">
                      {t.hero.panelStatus}
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                      {t.hero.panelTitle}
                    </h2>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#99c047] backdrop-blur-xs">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                </div>
              </div>

              {/* Clean operational capability rows */}
              <div className="divide-y divide-white/10 px-5 py-1.5">
                {t.hero.panelItems.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 py-3">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#99c047]" />
                    <div>
                      <div className="text-sm font-semibold text-white">{item.title}</div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-200/80">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
