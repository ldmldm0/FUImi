import { useState } from 'react'
import {
  ChevronRight,
  Clock,
  Globe,
  PiggyBank,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Headphones,
  Wrench,
  CalendarHeart,
  CalendarCheck,
  Filter,
  Wallet,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  PhoneIncoming,
  PhoneOutgoing,
  CheckCircle2,
} from 'lucide-react'
import {
  VOICE_AI_BENEFITS,
  VOICE_AI_USE_CASES,
  VOICE_QA_SIMULATOR_PRESETS,
} from '../data/phase3Services'
import LeadForm from '../components/LeadForm'

const BENEFIT_ICONS = {
  clock: Clock,
  globe: Globe,
  'piggy-bank': PiggyBank,
  sparkles: Sparkles,
  'trending-up': TrendingUp,
  'shield-check': ShieldCheck,
}

const CASE_ICONS = {
  headphones: Headphones,
  wrench: Wrench,
  'calendar-heart': CalendarHeart,
  'calendar-check': CalendarCheck,
  filter: Filter,
  wallet: Wallet,
}

export default function LlamadasIAPage({
  lang,
  t,
  onNavigate,
  onSelectDetailItem,
  onAskAi,
  preselectedCase = '',
}) {
  const [directionFilter, setDirectionFilter] = useState('all')
  const [qaPresetId, setQaPresetId] = useState('soporte')

  const activePreset =
    VOICE_QA_SIMULATOR_PRESETS.find((p) => p.id === qaPresetId) ||
    VOICE_QA_SIMULATOR_PRESETS[0]

  const filteredCases =
    directionFilter === 'all'
      ? VOICE_AI_USE_CASES
      : VOICE_AI_USE_CASES.filter((c) => c.direction === directionFilter)

  const formOptions =
    lang === 'es'
      ? [
          'Agente de Voz IA Inbound (Atención / Soporte / Citas)',
          'Agente de Voz IA Outbound (Confirmaciones / Leads / Cobranzas)',
          'Auditoría de Calidad de Llamadas con IA (100% grabaciones)',
          'Solución integral: Llamadas IA + Auditoría QA',
        ]
      : [
          'Inbound AI Voice Agent (Support / Scheduling)',
          'Outbound AI Voice Agent (Confirmations / Leads / Collections)',
          'AI Call Quality Auditing Platform (100% recordings)',
          'Full Suite: AI Voice Agents + AI QA Auditing',
        ]

  function scrollToForm() {
    const el = document.getElementById('llamadas-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner + Interactive AI Call QA Audit Simulator */}
      <section
        data-proactive-section="Llamadas IA Hero"
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer transition-colors hover:text-[#1e3a2f] dark:hover:text-[#99c047]"
            >
              {t.nav.home}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {t.nav.llamadasIa}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Procesamiento de Lenguaje Natural (NLP) · Voz IA + Auditoría QA'
                  : 'Natural Language Processing (NLP) · Voice AI + QA Auditing'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.55rem] dark:text-white">
                {lang === 'es'
                  ? 'Llamadas con Inteligencia Artificial y Auditoría de Calidad 100% automatizada.'
                  : 'AI-Powered Voice Calls and 100% Automated Call Quality Auditing.'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Las llamadas con IA combinan el procesamiento del lenguaje natural (NLP) y la automatización para interpretar, responder y gestionar interacciones telefónicas en tiempo real. Además, nuestra plataforma de Auditoría con IA analiza automáticamente el 100% de tus llamadas evaluando sentimiento, guion y KPIs.'
                  : 'AI voice calls combine natural language processing (NLP) and automation to handle inbound and outbound phone interactions in real time—paired with our AI Quality Auditing engine that evaluates 100% of calls for sentiment, script adherence, and KPIs.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Probar demo de Llamadas IA' : 'Book an AI Voice demo'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="llamadas-hero-ai-btn"
                  onClick={() =>
                    onAskAi({
                      service: 'Llamadas con IA & Auditoría de Calidad',
                      section: 'Subpágina Llamadas IA',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que te interesan las Llamadas con IA y la Auditoría de Calidad. ¿Buscas automatizar llamadas entrantes/salientes, auditar el 100% de tu Call Center actual o ambos?'
                          : 'I see you are exploring AI Voice Calls and AI Call QA Auditing. Are you looking to automate inbound/outbound calls, audit 100% of your existing call center, or both?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
              </div>
            </div>

            {/* Interactive Lightweight AI Call QA Audit Simulator */}
            <div className="lg:col-span-6">
              <div
                id="voice-qa-simulator"
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6 dark:border-slate-800 dark:bg-[#111c18]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
                      <AudioWaveform className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {lang === 'es'
                          ? 'Auditoría de Calidad con IA · Simulador'
                          : 'AI Call Quality Audit · Live Simulator'}
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'es'
                          ? 'Métricas referenciales por tipo de operación'
                          : 'Referential metrics by operation type'}
                      </p>
                    </div>
                  </div>

                  {/* Campaign Preset Switcher */}
                  <div className="flex flex-wrap gap-1" role="group" aria-label="QA Campaign Preset">
                    {VOICE_QA_SIMULATOR_PRESETS.map((preset) => {
                      const active = preset.id === qaPresetId
                      return (
                        <button
                          key={preset.id}
                          id={`voice-qa-preset-${preset.id}`}
                          type="button"
                          onClick={() => setQaPresetId(preset.id)}
                          className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {preset.label[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Top 3 KPI boxes */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'es' ? 'Llamadas atendidas' : 'Calls handled'}
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                      {activePreset.callsHandled}
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                      TMO {activePreset.avgHandleTime}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'es' ? 'Cumplimiento guion' : 'Script compliance'}
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                      {activePreset.scriptCompliance}%
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-medium text-[#558b2f] dark:text-[#99c047]">
                      {activePreset.auditedPct} {lang === 'es' ? 'auditadas' : 'audited'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'es' ? 'Sentimiento positivo' : 'Positive sentiment'}
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                      {activePreset.sentiment.positive}%
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'es' ? 'Alerta:' : 'Alert:'} {activePreset.sentiment.alert}%
                    </div>
                  </div>
                </div>

                {/* Sentiment Bar */}
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <span>
                      {lang === 'es' ? 'Análisis de sentimiento por IA' : 'AI Sentiment Distribution'}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'es' ? 'Positivo / Neutral / Alerta' : 'Positive / Neutral / Alert'}
                    </span>
                  </div>
                  <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full bg-[#7cb342] transition-all duration-500"
                      style={{ width: `${activePreset.sentiment.positive}%` }}
                    />
                    <div
                      className="h-full bg-slate-400 transition-all duration-500 dark:bg-slate-500"
                      style={{ width: `${activePreset.sentiment.neutral}%` }}
                    />
                    <div
                      className="h-full bg-amber-500 transition-all duration-500"
                      style={{ width: `${activePreset.sentiment.alert}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10.5px] text-slate-500 dark:text-slate-400">
                    <span>{lang === 'es' ? 'Positivo' : 'Positive'}: {activePreset.sentiment.positive}%</span>
                    <span>Neutral: {activePreset.sentiment.neutral}%</span>
                    <span>{lang === 'es' ? 'Alerta / Coaching' : 'Alert / Coaching'}: {activePreset.sentiment.alert}%</span>
                  </div>
                </div>

                {/* Script Compliance Rubric */}
                <div className="mt-4 space-y-2">
                  {activePreset.checks.map((chk) => (
                    <div key={chk.label.es} className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7cb342]" />
                        {chk.label[lang]}
                      </span>
                      <span className="font-bold text-[#1e3a2f] dark:text-[#99c047]">
                        {chk.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 6 Authentic Key Benefits */}
      <section
        data-proactive-section="Beneficios Llamadas IA"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Ventajas Operativas' : 'Operational Advantages'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es'
                ? '6 beneficios clave de las Llamadas con Inteligencia Artificial'
                : '6 key benefits of AI-Powered Voice Calls'}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VOICE_AI_BENEFITS.map((b) => {
              const Icon = BENEFIT_ICONS[b.icon] || Sparkles
              return (
                <div
                  key={b.id}
                  className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-colors hover:border-[#7cb342]/60 dark:border-slate-800 dark:bg-[#131e1a]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {b.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {b.desc[lang]}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Inbound / Outbound Interactive Use-Case Cards */}
      <section
        data-proactive-section="Casos de Uso Llamadas IA"
        className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Inbound & Outbound Automatizado' : 'Automated Inbound & Outbound'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Ejemplos reales de llamadas con Inteligencia Artificial'
                  : 'Real-world AI voice call use cases'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist">
              {[
                { id: 'all', label: lang === 'es' ? 'Todos (Inbound + Outbound)' : 'All (Inbound + Outbound)' },
                { id: 'inbound', label: 'Inbound', icon: PhoneIncoming },
                { id: 'outbound', label: 'Outbound', icon: PhoneOutgoing },
              ].map((tab) => {
                const active = directionFilter === tab.id
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    id={`voice-filter-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDirectionFilter(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-300'
                    }`}
                  >
                    {TabIcon && <TabIcon className="h-3.5 w-3.5" />}
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item) => {
              const Icon = CASE_ICONS[item.icon] || Headphones
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#f8fafc] p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#121c18] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/18">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-300">
                        {item.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <button
                      id={`voice-case-${item.id}`}
                      type="button"
                      onClick={() => onSelectDetailItem(item)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`voice-ai-${item.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: `Llamadas IA — ${item.title[lang]}`,
                          section: 'Casos de Uso Llamadas IA',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa automatizar "${item.title.es}" con Llamadas IA. ¿Quieres conocer volumen de minutos, integraciones con tu agenda/CRM y tiempos de puesta en marcha?`
                              : `I see you want to automate "${item.title.en}" with AI Voice Calls. Would you like to review minute volume, CRM/calendar integrations, and launch timelines?`,
                        })
                      }
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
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

      {/* Llamadas IA Consultation Form */}
      <section
        id="llamadas-contact-form"
        data-proactive-section="Formulario Llamadas IA"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131e1a]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Consúltanos ahora' : 'Consult us now'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Implementa Llamadas con IA y Auditoría QA en tu empresa'
                : 'Deploy AI Voice Calls & QA Auditing in your company'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Cuéntanos tu flujo de llamadas entrantes o salientes y agenda una prueba de voz real.'
                : 'Tell us about your inbound or outbound voice workflows to schedule a live voice test.'}
            </p>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={preselectedCase || formOptions[0]}
                customServiceOptions={formOptions}
                serviceFieldLabel={lang === 'es' ? 'Solución de Voz IA' : 'Voice AI Solution'}
                seccion="Llamadas IA"
                idPrefix="llamadas-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
