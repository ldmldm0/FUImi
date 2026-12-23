import { useState } from 'react'
import {
  ChevronRight,
  Layers,
  MessageSquareText,
  MailCheck,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Kanban,
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  Webhook,
  User,
} from 'lucide-react'
import { CRM_PILLARS } from '../data/phase3Services'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  layers: Layers,
  'message-square-text': MessageSquareText,
  'mail-check': MailCheck,
  'shield-check': ShieldCheck,
}

const INITIAL_DEALS = [
  { id: 'd1', company: 'Clínica Norte Salud', contact: 'Dra. Laura Gómez', value: 4200, stage: 'nuevo', channel: 'WhatsApp' },
  { id: 'd2', company: 'Grupo Logístico Andino', contact: 'Carlos Patiño', value: 6800, stage: 'contactado', channel: 'Instagram' },
  { id: 'd3', company: 'Universidad Empresarial', contact: 'Marcela Ruiz', value: 9500, stage: 'propuesta', channel: 'WhatsApp' },
  { id: 'd4', company: 'Financiera Alianza B2B', contact: 'Andrés Salgado', value: 12400, stage: 'ganado', channel: 'Facebook' },
]

const STAGE_ORDER = ['nuevo', 'contactado', 'propuesta', 'ganado']

const INBOX_THREADS = [
  {
    id: 't1',
    channel: 'WhatsApp',
    contact: 'Dra. Laura Gómez',
    company: 'Clínica Norte Salud',
    stage: 'Propuesta / Demo',
    time: '09:42',
    unread: true,
    messages: [
      { from: 'client', text: 'Hola, queremos centralizar WhatsApp y agendamiento médico en el CRM.' },
      { from: 'agent', text: '¡Perfecto Dra. Laura! Todo queda conectado en esta misma pantalla con trazabilidad.' },
    ],
  },
  {
    id: 't2',
    channel: 'Instagram',
    contact: 'Carlos Patiño',
    company: 'Grupo Logístico Andino',
    stage: 'Contactado',
    time: '09:28',
    unread: false,
    messages: [
      { from: 'client', text: 'Vi su publicación sobre CRM personalizado. ¿Se conecta con formularios web?' },
      { from: 'agent', text: 'Sí Carlos, vía webhooks en n8n cada formulario entra directo a tu tablero Kanban.' },
    ],
  },
  {
    id: 't3',
    channel: 'Facebook',
    contact: 'Andrés Salgado',
    company: 'Financiera Alianza B2B',
    stage: 'Ganado',
    time: '08:55',
    unread: false,
    messages: [
      { from: 'client', text: '¿Podemos enviar plantillas de recordatorio aprobadas por Meta desde el CRM?' },
      { from: 'agent', text: 'Totalmente. Las creas en el gestor y n8n las sincroniza con la API oficial de Meta.' },
    ],
  },
]

const INITIAL_TEMPLATES = [
  {
    id: 'tpl1',
    name: 'confirmacion_cita_medica',
    category: 'Utilidad',
    language: 'ES',
    body: 'Hola {{1}}, te recordamos tu cita el {{2}} a las {{3}} en nuestra sede principal.',
    button: 'Confirmar asistencia',
    status: 'Aprobada',
  },
  {
    id: 'tpl2',
    name: 'seguimiento_cotizacion_b2b',
    category: 'Marketing',
    language: 'ES',
    body: 'Hola {{1}}, compartimos la propuesta de {{2}} para {{3}}. ¿Agendamos una demo rápida?',
    button: 'Agendar demo',
    status: 'Pendiente',
  },
  {
    id: 'tpl3',
    name: 'aviso_promocion_generico',
    category: 'Marketing',
    language: 'ES',
    body: '¡Aprovecha hoy descuentos especiales sin límite!',
    button: 'Ver oferta',
    status: 'Rechazada',
  },
]

export default function CRMPage({
  lang,
  t,
  onNavigate,
  onSelectDetailItem,
  onAskAi,
}) {
  const [workbenchTab, setWorkbenchTab] = useState('kanban')
  const [deals, setDeals] = useState(INITIAL_DEALS)

  // Omnichannel Inbox state
  const [channelFilter, setChannelFilter] = useState('Todos')
  const [activeThreadId, setActiveThreadId] = useState('t1')

  // WhatsApp Template Manager state
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES)
  const [tplName, setTplName] = useState('recordatorio_demo_crm')
  const [tplCategory, setTplCategory] = useState('Utilidad')
  const [tplLang, setTplLang] = useState('ES')
  const [tplBody, setTplBody] = useState(
    'Hola {{1}}, tu demo personalizada de {{2}} está confirmada para hoy a las {{3}}.'
  )
  const [tplButton, setTplButton] = useState('Confirmar reunión')
  const [tplNotice, setTplNotice] = useState('')

  const stageMeta = {
    nuevo: { es: 'Nuevo Lead', en: 'New Lead' },
    contactado: { es: 'Contactado', en: 'Contacted' },
    propuesta: { es: 'Propuesta / Demo', en: 'Proposal / Demo' },
    ganado: { es: 'Ganado', en: 'Closed Won' },
  }

  function advanceDeal(dealId) {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d
        const idx = STAGE_ORDER.indexOf(d.stage)
        const nextStage = STAGE_ORDER[(idx + 1) % STAGE_ORDER.length]
        return { ...d, stage: nextStage }
      })
    )
  }

  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0)
  const wonPipeline = deals
    .filter((d) => d.stage === 'ganado')
    .reduce((acc, d) => acc + d.value, 0)

  const filteredThreads =
    channelFilter === 'Todos'
      ? INBOX_THREADS
      : INBOX_THREADS.filter((th) => th.channel === channelFilter)
  const activeThread =
    filteredThreads.find((th) => th.id === activeThreadId) ||
    filteredThreads[0] ||
    INBOX_THREADS[0]

  function handleCreateTemplate(e) {
    e.preventDefault()
    const cleanName = tplName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '_')
    if (!cleanName || !tplBody.trim()) return

    const newTpl = {
      id: `tpl_${Date.now()}`,
      name: cleanName,
      category: tplCategory,
      language: tplLang,
      body: tplBody.trim(),
      button: tplButton.trim() || 'Responder',
      status: 'Pendiente',
    }
    setTemplates((prev) => [newTpl, ...prev])
    setTplNotice(
      lang === 'es'
        ? `Plantilla "${cleanName}" enviada vía webhook a n8n → API de Meta (estado: Pendiente).`
        : `Template "${cleanName}" queued via n8n webhook → Meta API (status: Pending).`
    )
    setTplName('')
  }

  function statusBadgeStyle(status) {
    if (status === 'Aprobada') {
      return 'bg-emerald-500/12 text-emerald-700 border-emerald-500/30 dark:text-emerald-300'
    }
    if (status === 'Rechazada') {
      return 'bg-rose-500/12 text-rose-700 border-rose-500/30 dark:text-rose-300'
    }
    return 'bg-amber-500/12 text-amber-700 border-amber-500/30 dark:text-amber-300'
  }

  function translateStatus(status) {
    if (lang === 'es') return status
    if (status === 'Aprobada') return 'Approved'
    if (status === 'Rechazada') return 'Rejected'
    return 'Pending'
  }

  const crmOptions =
    lang === 'es'
      ? [
          'CRM a la medida con Kanban y Dashboards',
          'CRM + Bandeja Omnicanal (Chatwoot + n8n)',
          'Gestor de Plantillas WhatsApp (n8n → Meta API)',
          'CRM Integral + Automatizaciones e IA',
        ]
      : [
          'Custom CRM with Kanban & Dashboards',
          'CRM + Embedded Omnichannel Inbox (Chatwoot + n8n)',
          'WhatsApp Template Manager (n8n → Meta API)',
          'Full Custom CRM + AI Automations',
        ]

  function scrollToForm() {
    const el = document.getElementById('crm-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="CRM Personalizado Hero"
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
              {t.nav.crm}
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es'
                ? 'CRM a la Medida · Kanban · Bandeja Omnicanal (Chatwoot + n8n) · Meta API'
                : 'Custom CRM · Kanban · Embedded Inbox (Chatwoot + n8n) · Meta API'}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
              {lang === 'es'
                ? 'Opera toda tu gestión comercial y omnicanal desde una sola interfaz, sin saltar entre plataformas.'
                : 'Run your entire commercial pipeline and omnichannel inbox from one unified interface.'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Construimos tu CRM personalizado con embudos Kanban, tareas, dashboards en vivo, bandeja unificada de WhatsApp, Instagram y Facebook (con Chatwoot y n8n por debajo) y gestor nativo de plantillas oficiales de WhatsApp conectadas a la API de Meta.'
                : 'We build your custom CRM with configurable Kanban pipelines, live dashboards, a unified WhatsApp, Instagram, and Facebook inbox (powered by Chatwoot + n8n under the hood), and an integrated Meta WhatsApp template manager.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <span>
                  {lang === 'es' ? 'Solicitar demo de CRM a medida' : 'Request custom CRM demo'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="crm-hero-ai-btn"
                onClick={() =>
                  onAskAi({
                    service: 'CRM Personalizado & Automatizaciones',
                    section: 'Subpágina CRM',
                    proactiveMessage:
                      lang === 'es'
                        ? 'Veo que estás explorando nuestro CRM a la medida con bandeja omnicanal (Chatwoot + n8n) y gestor de plantillas de WhatsApp. ¿Cuántos asesores comerciales usarían el CRM y qué canales quieres conectar?'
                        : 'I see you are exploring our custom CRM with embedded omnichannel inbox (Chatwoot + n8n) and WhatsApp template manager. How many sales reps will use it and which channels do you want connected?',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
              >
                <Sparkles className="h-4 w-4 text-[#7cb342]" />
                <span>{t.services.askAi}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3-in-1 CRM Workbench Preview */}
      <section
        data-proactive-section="Demo Interactiva CRM"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Vista Interactiva de Plataforma' : 'Interactive Platform Preview'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Explora los 3 módulos clave de nuestro CRM'
                  : 'Explore the 3 core modules of our Custom CRM'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist">
              {[
                { id: 'kanban', icon: Kanban, label: lang === 'es' ? '1. Pipeline Kanban' : '1. Kanban Pipeline' },
                { id: 'inbox', icon: MessageSquareText, label: lang === 'es' ? '2. Bandeja (Chatwoot + n8n)' : '2. Inbox (Chatwoot + n8n)' },
                { id: 'templates', icon: MailCheck, label: lang === 'es' ? '3. Plantillas WhatsApp (Meta)' : '3. WhatsApp Templates (Meta)' },
              ].map((tb) => {
                const active = workbenchTab === tb.id
                const TabIcon = tb.icon
                return (
                  <button
                    key={tb.id}
                    id={`crm-workbench-${tb.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWorkbenchTab(tb.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-300'
                    }`}
                  >
                    <TabIcon className="h-3.5 w-3.5" />
                    <span>{tb.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Workbench Container */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-[#111c18]">
            {/* TAB 1: Interactive Kanban Pipeline */}
            {workbenchTab === 'kanban' && (
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {lang === 'es'
                        ? 'Pipeline Comercial Kanban (haz clic en cualquier tarjeta para avanzar de etapa)'
                        : 'Commercial Kanban Pipeline (click any card to advance stage)'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'es'
                        ? 'Etapas configurables, seguimiento de tareas, notas y KPIs en tiempo real.'
                        : 'Configurable stages, tasks, notes, and live conversion KPIs.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="rounded-lg bg-[#f8fafc] px-3 py-1.5 border border-slate-200 dark:border-slate-700 dark:bg-[#0c1411]">
                      <span className="text-slate-500 dark:text-slate-400">Pipeline: </span>
                      <strong className="text-[#1e3a2f] dark:text-[#99c047]">
                        ${totalPipeline.toLocaleString('en-US')} USD
                      </strong>
                    </div>
                    <div className="rounded-lg bg-[#7cb342]/12 px-3 py-1.5 border border-[#7cb342]/30">
                      <span className="text-slate-600 dark:text-slate-300">
                        {lang === 'es' ? 'Ganado: ' : 'Won: '}
                      </span>
                      <strong className="text-[#1e3a2f] dark:text-[#99c047]">
                        ${wonPipeline.toLocaleString('en-US')} USD
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {STAGE_ORDER.map((stageKey) => {
                    const stageDeals = deals.filter((d) => d.stage === stageKey)
                    return (
                      <div
                        key={stageKey}
                        className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                          <span>{stageMeta[stageKey][lang]}</span>
                          <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] dark:bg-slate-800">
                            {stageDeals.length}
                          </span>
                        </div>
                        <div className="mt-3 space-y-2.5">
                          {stageDeals.map((deal) => (
                            <button
                              key={deal.id}
                              type="button"
                              onClick={() => advanceDeal(deal.id)}
                              className="w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-3 text-left shadow-2xs transition-all hover:border-[#7cb342] dark:border-slate-700/80 dark:bg-[#131e1a]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  {deal.company}
                                </span>
                                <span className="rounded bg-[#1e3a2f]/8 px-1.5 py-0.5 text-[10px] font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                                  {deal.channel}
                                </span>
                              </div>
                              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                                {deal.contact}
                              </div>
                              <div className="mt-2 flex items-center justify-between text-[11px]">
                                <span className="font-bold text-[#558b2f] dark:text-[#99c047]">
                                  ${deal.value.toLocaleString('en-US')}
                                </span>
                                <span className="text-slate-400">
                                  {lang === 'es' ? 'Avanzar →' : 'Advance →'}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: Embedded Omnichannel Inbox (CRM UI <-> n8n <-> Chatwoot) */}
            {workbenchTab === 'inbox' && (
              <div className="p-5 sm:p-7">
                {/* Architecture Strip */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7cb342]/30 bg-[#1e3a2f] px-4 py-3 text-xs text-white dark:bg-[#0b1410]">
                  <div className="flex items-center gap-2 font-semibold text-[#99c047]">
                    <Webhook className="h-4 w-4" />
                    <span>
                      {lang === 'es'
                        ? 'Arquitectura invisible para tu equipo:'
                        : 'Seamless under-the-hood architecture:'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-200">
                    <span className="rounded bg-white/10 px-2 py-0.5">WhatsApp · IG · FB</span>
                    <span>→</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-semibold text-[#99c047]">
                      Chatwoot (motor)
                    </span>
                    <span>↔</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-semibold text-[#99c047]">
                      n8n (APIs & Webhooks)
                    </span>
                    <span>↔</span>
                    <span className="rounded bg-[#7cb342] px-2 py-0.5 font-bold text-[#0b110f]">
                      {lang === 'es' ? 'Tu CRM (1 sola pestaña)' : 'Your CRM (1 tab)'}
                    </span>
                  </div>
                </div>

                {/* Channel Filters */}
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {['Todos', 'WhatsApp', 'Instagram', 'Facebook'].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setChannelFilter(ch)}
                      className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        channelFilter === ch
                          ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {ch === 'Todos' && lang === 'en' ? 'All Channels' : ch}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-12">
                  {/* Thread List */}
                  <div className="space-y-2 lg:col-span-4">
                    {filteredThreads.map((th) => {
                      const active = th.id === activeThread.id
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => setActiveThreadId(th.id)}
                          className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[#7cb342] bg-[#7cb342]/8 dark:bg-[#7cb342]/12'
                              : 'border-slate-200 bg-[#f8fafc] hover:border-slate-300 dark:border-slate-800 dark:bg-[#0c1411]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              {th.contact}
                            </span>
                            <span className="text-[10.5px] text-slate-400">{th.time}</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-slate-500 dark:text-slate-400">{th.company}</span>
                            <span className="rounded bg-[#1e3a2f]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/20 dark:text-[#99c047]">
                              {th.channel}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Conversation Pane */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#f8fafc] p-4 lg:col-span-5 dark:border-slate-800 dark:bg-[#0c1411]">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {activeThread.contact}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {activeThread.channel} · {activeThread.company}
                          </div>
                        </div>
                        <span className="rounded-md bg-[#7cb342]/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                          Sync Chatwoot
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {activeThread.messages.map((m, i) => (
                          <div
                            key={i}
                            className={`flex ${m.from === 'agent' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                                m.from === 'agent'
                                  ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#15221d] dark:text-slate-200'
                              }`}
                            >
                              {m.text}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Side-by-side CRM Lead Context Card */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3 dark:border-slate-800 dark:bg-[#131e1a]">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                      <User className="h-4 w-4 text-[#7cb342]" />
                      <span>{lang === 'es' ? 'Ficha CRM en vivo' : 'Live CRM Profile'}</span>
                    </div>
                    <dl className="mt-3.5 space-y-2.5 text-xs">
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {lang === 'es' ? 'Cuenta' : 'Account'}
                        </dt>
                        <dd className="font-semibold text-slate-900 dark:text-white">
                          {activeThread.company}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {lang === 'es' ? 'Etapa Kanban' : 'Kanban Stage'}
                        </dt>
                        <dd className="mt-0.5 inline-block rounded bg-[#1e3a2f]/10 px-2 py-0.5 font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                          {activeThread.stage}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400">
                          {lang === 'es' ? 'Siguiente tarea' : 'Next task'}
                        </dt>
                        <dd className="font-medium text-slate-700 dark:text-slate-200">
                          {lang === 'es'
                            ? 'Enviar propuesta y confirmar reunión'
                            : 'Send proposal & confirm meeting'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: WhatsApp Template Manager (n8n -> Meta API) */}
            {workbenchTab === 'templates' && (
              <div className="p-5 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Builder Form */}
                  <form onSubmit={handleCreateTemplate} className="space-y-3.5 lg:col-span-6">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {lang === 'es'
                          ? 'Crear plantilla oficial de WhatsApp (n8n → API de Meta)'
                          : 'Create official WhatsApp template (n8n → Meta API)'}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {lang === 'es'
                          ? 'Prueba crear una plantilla con variables {{1}} y botones; se registra vía webhook para revisión de Meta.'
                          : 'Test creating a template with {{1}} variables and buttons; submitted via webhook to Meta review.'}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          {lang === 'es' ? 'Nombre' : 'Name'}
                        </label>
                        <input
                          id="crm-tpl-name"
                          type="text"
                          value={tplName}
                          onChange={(e) => setTplName(e.target.value)}
                          placeholder="recordatorio_pago"
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          {lang === 'es' ? 'Categoría' : 'Category'}
                        </label>
                        <select
                          value={tplCategory}
                          onChange={(e) => setTplCategory(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                        >
                          <option value="Utilidad">Utilidad</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Autenticación">Autenticación</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          {lang === 'es' ? 'Idioma' : 'Language'}
                        </label>
                        <select
                          value={tplLang}
                          onChange={(e) => setTplLang(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                        >
                          <option value="ES">ES (Español)</option>
                          <option value="EN">EN (English)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                        {lang === 'es' ? 'Texto y variables ({{1}}, {{2}}...)' : 'Body text & variables ({{1}}, {{2}}...)'}
                      </label>
                      <textarea
                        rows={3}
                        value={tplBody}
                        onChange={(e) => setTplBody(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                        {lang === 'es' ? 'Botón interactivo' : 'Interactive CTA button'}
                      </label>
                      <input
                        type="text"
                        value={tplButton}
                        onChange={(e) => setTplButton(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                      />
                    </div>

                    <button
                      id="crm-tpl-submit-btn"
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>
                        {lang === 'es'
                          ? 'Enviar a revisión Meta (simulación vía n8n)'
                          : 'Submit to Meta review (n8n simulation)'}
                      </span>
                    </button>

                    {tplNotice && (
                      <p className="rounded-lg border border-[#7cb342]/30 bg-[#7cb342]/10 px-3 py-2 text-xs font-medium text-[#1e3a2f] dark:text-[#99c047]">
                        {tplNotice}
                      </p>
                    )}
                  </form>

                  {/* Template Status List */}
                  <div className="space-y-3 lg:col-span-6">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>
                        {lang === 'es'
                          ? 'Estado de plantillas sincronizadas con Meta'
                          : 'Template approval status synced with Meta'}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {templates.length} {lang === 'es' ? 'plantillas' : 'templates'}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {templates.map((tpl) => (
                        <div
                          key={tpl.id}
                          className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-xs font-bold text-slate-900 dark:text-white">
                              {tpl.name}
                            </code>
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${statusBadgeStyle(
                                tpl.status
                              )}`}
                            >
                              {tpl.status === 'Aprobada' && <CheckCircle2 className="h-3 w-3" />}
                              {tpl.status === 'Pendiente' && <Clock className="h-3 w-3" />}
                              {tpl.status === 'Rechazada' && <XCircle className="h-3 w-3" />}
                              {translateStatus(tpl.status)}
                            </span>
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            {tpl.category} · {tpl.language}
                          </div>
                          <p className="mt-2 rounded-lg bg-white p-2.5 text-xs text-slate-700 border border-slate-200/70 dark:border-slate-800 dark:bg-[#131e1a] dark:text-slate-200">
                            {tpl.body}
                          </p>
                          <div className="mt-2">
                            <span className="inline-block rounded border border-[#7cb342]/40 bg-[#7cb342]/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                              {tpl.button}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4 Clickable CRM Pillar Cards */}
      <section
        data-proactive-section="Capacidades CRM"
        className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {CRM_PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon] || Layers
              return (
                <article
                  key={pillar.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-[#f8fafc] p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#121c18] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/18">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {pillar.badge[lang]}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {pillar.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <button
                      id={`crm-pillar-${pillar.id}`}
                      type="button"
                      onClick={() => onSelectDetailItem(pillar)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`crm-ai-${pillar.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: `CRM — ${pillar.title[lang]}`,
                          section: 'Capacidades CRM',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa "${pillar.title.es}" en nuestro CRM personalizado. ¿Quieres conocer tiempos de desarrollo, integraciones y costos estimados?`
                              : `I see you are interested in "${pillar.title.en}" for our custom CRM. Would you like to review build timelines, integrations, and estimated investment?`,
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

      {/* CRM Consultation Form */}
      <section
        id="crm-contact-form"
        data-proactive-section="Formulario CRM"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131e1a]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Arquitectura CRM a la Medida' : 'Custom CRM Architecture'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Diseñemos tu CRM propio conectado a WhatsApp y automatizaciones'
                : 'Let’s build your custom CRM connected to WhatsApp and automations'}
            </h2>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={crmOptions[0]}
                customServiceOptions={crmOptions}
                serviceFieldLabel={lang === 'es' ? 'Alcance CRM' : 'CRM Scope'}
                seccion="CRM Personalizado"
                idPrefix="crm-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
