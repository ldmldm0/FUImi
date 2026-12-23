import { useState } from 'react'
import {
  ChevronRight,
  SearchCheck,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Database,
  Globe2,
  BarChart3,
  ExternalLink,
} from 'lucide-react'
import {
  B2B_PILLARS,
  PROSPEKTA_DASHBOARD_REGIONS,
} from '../data/phase2Services'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  'search-check': SearchCheck,
  'phone-call': PhoneCall,
  'shield-check': ShieldCheck,
}

export default function B2BPage({
  lang,
  t,
  onNavigate,
  onSelectPhase2Item,
  onAskAi,
}) {
  const [regionId, setRegionId] = useState('latam')
  const [chartTab, setChartTab] = useState('seniority')

  const activeRegion =
    PROSPEKTA_DASHBOARD_REGIONS.find((r) => r.id === regionId) ||
    PROSPEKTA_DASHBOARD_REGIONS[0]

  const distributionList =
    chartTab === 'seniority' ? activeRegion.seniority : activeRegion.sectors

  const b2bOptions =
    lang === 'es'
      ? [
          'Construcción de base de datos B2B (Prospekta B2B)',
          'Investigación de cuentas objetivo (ABM)',
          'Validación telefónica y actualización de tomadores de decisión',
          'Base verificada + Campaña Outbound / Email Masivo',
        ]
      : [
          'B2B Decision-Maker Database (Prospekta B2B)',
          'Target Account Research (ABM)',
          'Live Phone Verification & Contact Enrichment',
          'Verified Database + Outbound / Bulk Email Campaign',
        ]

  function scrollToB2BForm() {
    const el = document.getElementById('b2b-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner: Fiumi Connect B2B × Prospekta B2B */}
      <section
        data-proactive-section="B2B Prospekta Hero"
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
              B2B · Prospekta B2B
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Tomadores de Decisión B2B · Potenciado con Prospekta B2B'
                  : 'B2B Decision-Makers · Powered by Prospekta B2B'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.55rem] dark:text-white">
                {lang === 'es'
                  ? 'Encuentra tomadores de decisión B2B con datos verificados y listos para vender.'
                  : 'Reach B2B decision-makers with verified data ready for commercial outreach.'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Combinamos la experiencia de Fiumi Connect en construcción y confirmación telefónica de bases B2B con Prospekta B2B (prospektab2b.com): investigación de cuentas objetivo, segmentación por país, sector, empresa y seniority, y validación técnica de correos corporativos.'
                  : 'We pair Fiumi Connect’s phone-verified B2B research with Prospekta B2B (prospektab2b.com): target account intelligence, segmentation by country, industry, company, and seniority, plus technical corporate email validation.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToB2BForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Cotizar base de datos B2B' : 'Quote a B2B database'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="b2b-hero-ai-btn"
                  onClick={() =>
                    onAskAi({
                      service: 'Prospekta B2B & Inteligencia Comercial',
                      section: 'Subpágina B2B / Prospekta B2B',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que estás explorando Prospekta B2B. ¿A qué países, sectores y cargos de tomadores de decisión quieres llegar para calcular tamaño de base y tiempos?'
                          : 'I see you are exploring Prospekta B2B. Which countries, industries, and decision-maker roles are you targeting so we can size your verified list?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
                <a
                  href="https://prospektab2b.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e3a2f] underline-offset-4 hover:underline dark:text-[#99c047]"
                >
                  <span>prospektab2b.com</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive Mini-Dashboard Visual (Prospekta B2B Metrics) */}
            <div className="lg:col-span-6">
              <div
                id="prospekta-mini-dashboard"
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6 dark:border-slate-800 dark:bg-[#111c18]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
                      <BarChart3 className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {lang === 'es'
                          ? 'Panel de Inteligencia · Prospekta B2B'
                          : 'Intelligence Snapshot · Prospekta B2B'}
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'es'
                          ? 'Métricas referenciales por mercado objetivo'
                          : 'Referential benchmarks by target market'}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Region Filter */}
                  <div className="flex flex-wrap gap-1" role="group" aria-label="Region filter">
                    {PROSPEKTA_DASHBOARD_REGIONS.map((reg) => {
                      const active = reg.id === regionId
                      return (
                        <button
                          key={reg.id}
                          id={`b2b-region-${reg.id}`}
                          type="button"
                          onClick={() => setRegionId(reg.id)}
                          className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                          }`}
                        >
                          {reg.label[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Top 2 KPI Cards: Contact Rate + Email Verification Status */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {lang === 'es' ? 'Tasa de contacto efectivo' : 'Effective contact rate'}
                      </span>
                      <Globe2 className="h-3.5 w-3.5 text-[#7cb342]" />
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                        {activeRegion.contactRate}%
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {activeRegion.avgAccounts}{' '}
                        {lang === 'es' ? 'cuentas/campaña' : 'accounts/campaign'}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#7cb342] transition-all duration-500"
                        style={{ width: `${activeRegion.contactRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        {lang === 'es' ? 'Verificación de correos' : 'Email verification status'}
                      </span>
                      <ShieldCheck className="h-3.5 w-3.5 text-[#7cb342]" />
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                        {activeRegion.verifiedEmails}%
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {lang === 'es' ? 'válidos corporativos' : 'verified corporate'}
                      </span>
                    </div>
                    {/* Segmented verification bar */}
                    <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full bg-[#1e3a2f] transition-all duration-500 dark:bg-[#7cb342]"
                        style={{ width: `${activeRegion.verifiedEmails}%` }}
                        title="Verified"
                      />
                      <div
                        className="h-full bg-amber-400 transition-all duration-500"
                        style={{ width: `${activeRegion.catchAllEmails}%` }}
                        title="Catch-all"
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-slate-500 dark:text-slate-400">
                      <span>
                        {lang === 'es' ? 'Válidos' : 'Valid'}: {activeRegion.verifiedEmails}%
                      </span>
                      <span>Catch-all: {activeRegion.catchAllEmails}%</span>
                      <span>
                        {lang === 'es' ? 'Descartados' : 'Filtered'}: {activeRegion.discardedEmails}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Distribution by Seniority / Sector Toggle */}
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0c1411]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {lang === 'es' ? 'Distribución verificada' : 'Verified distribution'}
                    </span>
                    <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 text-[11px] font-semibold dark:border-slate-700 dark:bg-[#131e1a]">
                      <button
                        type="button"
                        id="b2b-chart-seniority"
                        onClick={() => setChartTab('seniority')}
                        className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
                          chartTab === 'seniority'
                            ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lang === 'es' ? 'Por cargo / seniority' : 'By seniority'}
                      </button>
                      <button
                        type="button"
                        id="b2b-chart-sectors"
                        onClick={() => setChartTab('sectors')}
                        className={`cursor-pointer rounded px-2 py-0.5 transition-colors ${
                          chartTab === 'sectors'
                            ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lang === 'es' ? 'Por sector' : 'By sector'}
                      </button>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {distributionList.map((row) => (
                      <div key={row.label.es}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-700 dark:text-slate-200">
                            {row.label[lang]}
                          </span>
                          <span className="font-bold text-[#1e3a2f] dark:text-[#99c047]">
                            {row.pct}%
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-[#1e3a2f] transition-all duration-500 dark:bg-[#99c047]"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Methodology Clickable Cards */}
      <section
        data-proactive-section="Metodología B2B"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Proceso Verificado en 3 Fases' : '3-Stage Verified Process'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es'
                ? 'Cómo construimos y validamos tus bases de tomadores de decisión B2B'
                : 'How we research and verify your B2B decision-maker databases'}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {B2B_PILLARS.map((step) => {
              const Icon = ICON_MAP[step.icon] || SearchCheck
              return (
                <article
                  key={step.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {step.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {step.title[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`b2b-step-${step.id}`}
                      type="button"
                      onClick={() => onSelectPhase2Item(step)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: `Prospekta B2B — ${step.title[lang]}`,
                          section: 'Metodología B2B',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa la fase de ${step.title.es}. ¿Te cuento qué campos entregamos y cómo garantizamos la vigencia de los datos?`
                              : `I see you are interested in ${step.title.en}. Would you like to review our exact deliverable schema and verification guarantees?`,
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

          {/* Deliverable Fields Strip */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#1e3a2f] p-6 text-white sm:p-7 dark:border-slate-800 dark:bg-[#101c17]">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#99c047]">
                  <Database className="h-4 w-4" />
                  <span>{t.prospekta.deliverableTitle}</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-200">
                  {lang === 'es'
                    ? 'Al finalizar la gestión entregamos tu base limpia y segmentada con los campos exactos para tu equipo comercial.'
                    : 'Upon completion we deliver a clean, segmented file with every field your sales team needs.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
      </section>

      {/* B2B Consultation Form */}
      <section
        id="b2b-contact-form"
        data-proactive-section="Formulario B2B"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Un experto en B2B te contactará' : 'A B2B specialist will contact you'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Solicita tu base de tomadores de decisión con Prospekta B2B'
                : 'Request your verified B2B decision-maker database'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Cuéntanos qué países, sectores y cargos objetivo deseas prospectar.'
                : 'Tell us which countries, industries, and target executive roles you want to reach.'}
            </p>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={b2bOptions[0]}
                customServiceOptions={b2bOptions}
                serviceFieldLabel={lang === 'es' ? 'Enfoque B2B' : 'B2B Scope'}
                seccion="B2B / Prospekta B2B"
                idPrefix="b2b-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
