import { ArrowRight, Sparkles, Database, CheckCircle2 } from 'lucide-react'

export default function ProspektaSection({ lang, t, onOpenContact, onAskAi, onNavigate }) {
  return (
    <section
      id="prospekta"
      data-proactive-section="Prospekta B2B"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-18 sm:py-22 dark:border-slate-800/80 dark:bg-[#0b110f]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#1e3a2f] text-white shadow-lg dark:border-slate-800 dark:bg-[#101c17]">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
            {/* Left narrative & CTA */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#99c047]">
                {t.prospekta.eyebrow}
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                {t.prospekta.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                {t.prospekta.subtitle}
              </p>

              {/* Deliverable schema strip */}
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#99c047]">
                  <Database className="h-3.5 w-3.5" />
                  <span>{t.prospekta.deliverableTitle}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.prospekta.deliverableFields.map((field) => (
                    <span
                      key={field}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#99c047]" />
                      {field}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="prospekta-demo-btn"
                  onClick={() =>
                    onOpenContact(
                      lang === 'es'
                        ? 'Prospekta B2B & Inteligencia Comercial'
                        : 'Prospekta B2B & Commercial Intelligence'
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#7cb342] px-5 py-2.5 text-sm font-semibold text-[#0b110f] transition-colors hover:bg-[#99c047]"
                >
                  <span>{t.prospekta.ctaDemo}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="prospekta-ai-btn"
                  onClick={() =>
                    onAskAi({
                      service: 'Prospekta B2B & Inteligencia Comercial',
                      section: 'Prospekta B2B',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que te interesa Prospekta B2B. ¿Qué países, sectores o cargos de tomadores de decisión te gustaría prospectar para armar tu cotización?'
                          : 'I see you are interested in Prospekta B2B. Which countries, industries, or executive roles would you like to target for your quote?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <Sparkles className="h-4 w-4 text-[#99c047]" />
                  <span>{t.prospekta.ctaAi}</span>
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    id="prospekta-detail-btn"
                    onClick={() => onNavigate('/b2b')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#99c047] hover:text-[#99c047]"
                  >
                    <span>{t.services.viewFullDetail}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right 3-step verified methodology */}
            <div className="space-y-4 lg:col-span-6">
              {t.prospekta.steps.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-4 rounded-xl border border-white/12 bg-white/6 p-5 backdrop-blur-xs"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7cb342]/20 font-display text-sm font-extrabold text-[#99c047]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200/85">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
