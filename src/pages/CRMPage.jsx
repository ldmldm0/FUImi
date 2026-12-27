import { useState } from 'react'
import {
  ChevronRight,
  PhoneCall,
  Users,
  Tags,
  Bot,
  CalendarHeart,
  Sparkles,
  BriefcaseBusiness,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Search,
  CheckCircle2,
  MessageSquareText,
  ShieldCheck,
  BarChart3,
} from 'lucide-react'
import { CRM_INDUSTRY_SIMULATORS, CRM_PILLARS } from '../data/phase3Services'
import LeadForm from '../components/LeadForm'

const INDUSTRY_ICONS = {
  'calendar-heart': CalendarHeart,
  sparkles: Sparkles,
  'briefcase-business': BriefcaseBusiness,
}

const PILLAR_ICONS = {
  'message-square-text': MessageSquareText,
  'shield-check': ShieldCheck,
}

export default function CRMPage({
  lang,
  t,
  onNavigate,
  onSelectDetailItem,
  onAskAi,
}) {
  const [selectedIndustryId, setSelectedIndustryId] = useState('clinicas')
  const [activeScreen, setActiveScreen] = useState('calls')

  // Interactive visual demo states (per industry, zero credit consumption)
  const [contactSearch, setContactSearch] = useState('')
  const [customTagsByIndustry, setCustomTagsByIndustry] = useState({})
  const [newTagInput, setNewTagInput] = useState('')
  const [selectedTagFilter, setSelectedTagFilter] = useState('')

  const [customQAByIndustry, setCustomQAByIndustry] = useState({})
  const [newQuestion, setNewQuestion] = useState('')
  const [newAnswer, setNewAnswer] = useState('')

  const industry =
    CRM_INDUSTRY_SIMULATORS.find((i) => i.id === selectedIndustryId) ||
    CRM_INDUSTRY_SIMULATORS[0]

  const allTags = [
    ...industry.initialTags,
    ...(customTagsByIndustry[industry.id] || []),
  ]

  const allQA = [
    ...(customQAByIndustry[industry.id] || []),
    ...industry.initialQA,
  ]

  const filteredContacts = industry.contacts.filter((c) => {
    const q = contactSearch.trim().toLowerCase()
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role[lang].toLowerCase().includes(q) ||
      c.tags.some((tg) => tg.toLowerCase().includes(q))
    const matchesTag = !selectedTagFilter || c.tags.includes(selectedTagFilter)
    return matchesSearch && matchesTag
  })

  function buildScreenAiExplanation(ind, screenId) {
    const indName = ind.name[lang]
    if (screenId === 'calls') {
      return lang === 'es'
        ? `Simulador de ${indName}: Aquí es donde ves el volumen de llamadas recibidas, la tasa de atención y las métricas diarias de tu operación en tiempo real. ¿Quieres saber cómo conectamos tus líneas al CRM?`
        : `${indName} Simulator: Here is where you track inbound call volume, answer rate, and daily operational metrics in real time. Would you like to see how we connect your phone lines?`
    }
    if (screenId === 'contacts') {
      return lang === 'es'
        ? `Simulador de ${indName}: En esta pantalla gestionas todos tus contactos y socios con su historial reciente, teléfonos y etiquetas en un solo lugar. ¿Te gustaría ver cómo migramos tu base actual?`
        : `${indName} Simulator: On this screen you manage all your contacts and partners with recent history, phones, and tags in one unified directory. Want to see how we migrate your existing list?`
    }
    if (screenId === 'tags') {
      return lang === 'es'
        ? `Simulador de ${indName}: Aquí agregas y organizas etiquetas personalizadas para segmentar clientes y activar recordatorios o campañas automáticas. ¡Prueba agregar una etiqueta en pantalla!`
        : `${indName} Simulator: Here you create and organize custom tags to segment clients and trigger automated reminders or campaigns. Try adding a custom tag right on screen!`
    }
    return lang === 'es'
      ? `Simulador de ${indName}: Aquí configuras las preguntas y respuestas de tu asistente inteligente para que atienda 24/7 con la información exacta de tu negocio. ¡Prueba añadir una pregunta frecuente!`
      : `${indName} Simulator: Here you configure your AI assistant’s questions and answers so it responds 24/7 with your exact business details. Try adding a sample FAQ!`
  }

  function handleSelectIndustry(ind) {
    setSelectedIndustryId(ind.id)
    setContactSearch('')
    setSelectedTagFilter('')
    onAskAi({
      service: `Simulador CRM · ${ind.name[lang]}`,
      section: `Simulador CRM (${ind.name[lang]} · ${activeScreen})`,
      proactiveMessage: buildScreenAiExplanation(ind, activeScreen),
      openWidget: false,
    })
  }

  function handleSelectScreen(screenId) {
    setActiveScreen(screenId)
    onAskAi({
      service: `Simulador CRM · ${industry.name[lang]}`,
      section: `Simulador CRM (${industry.name[lang]} · ${screenId})`,
      proactiveMessage: buildScreenAiExplanation(industry, screenId),
      openWidget: false,
    })
  }

  function handleAddTag(e) {
    e.preventDefault()
    const clean = newTagInput.trim()
    if (!clean || allTags.includes(clean)) return
    setCustomTagsByIndustry((prev) => ({
      ...prev,
      [industry.id]: [...(prev[industry.id] || []), clean],
    }))
    setNewTagInput('')
  }

  function handleAddQA(e) {
    e.preventDefault()
    if (!newQuestion.trim() || !newAnswer.trim()) return
    const item = {
      id: `custom_qa_${Date.now()}`,
      question: { es: newQuestion.trim(), en: newQuestion.trim() },
      answer: { es: newAnswer.trim(), en: newAnswer.trim() },
    }
    setCustomQAByIndustry((prev) => ({
      ...prev,
      [industry.id]: [item, ...(prev[industry.id] || [])],
    }))
    setNewQuestion('')
    setNewAnswer('')
  }

  const screens = [
    { id: 'calls', icon: PhoneCall, label: lang === 'es' ? 'Llamadas y métricas' : 'Calls & metrics' },
    { id: 'contacts', icon: Users, label: lang === 'es' ? 'Contactos y socios' : 'Contacts & partners' },
    { id: 'tags', icon: Tags, label: lang === 'es' ? 'Etiquetas' : 'Tags' },
    { id: 'bot-qa', icon: Bot, label: lang === 'es' ? 'Preguntas del Bot' : 'Bot Q&A' },
  ]

  const crmOptions =
    lang === 'es'
      ? [
          'CRM personalizado para Clínicas y Salud',
          'CRM personalizado para Salón de Belleza / Peluquería',
          'CRM personalizado para Empresa de Servicios / B2B',
          'CRM a la medida con automatizaciones de procesos',
        ]
      : [
          'Custom CRM for Clinics & Healthcare',
          'Custom CRM for Beauty Salon / Hair Studio',
          'Custom CRM for B2B Services & Corporate',
          'Custom CRM with business process automations',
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
                ? 'CRM Personalizado · Plataforma Omnicanal Integrada · Automatizaciones a Medida'
                : 'Custom CRM · Integrated Omnichannel Platform · Tailored Automations'}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
              {lang === 'es'
                ? 'Opera toda tu gestión comercial, contactos y asistente desde una sola interfaz a medida.'
                : 'Run your entire commercial workflow, contacts, and AI assistant from one custom interface.'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Prueba nuestros simuladores interactivos por industria para ver en acción cómo luce un CRM personalizado para tu negocio: llamadas recibidas, contactos y socios, etiquetas inteligentes y configuración de respuestas del asistente.'
                : 'Explore our interactive industry simulators to experience how a tailored CRM works for your business: inbound call metrics, contacts & partners, smart tags, and assistant Q&A configuration.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <span>
                  {lang === 'es' ? 'Solicitar CRM a la medida' : 'Request a custom CRM'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="crm-hero-ai-btn"
                onClick={() =>
                  onAskAi({
                    service: `CRM Personalizado · ${industry.name[lang]}`,
                    section: 'Simulador Interactivo CRM',
                    proactiveMessage: buildScreenAiExplanation(industry, activeScreen),
                    openWidget: true,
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

      {/* Interactive Industry Simulators Section */}
      <section
        id="crm-simulators"
        data-proactive-section="Simulador Interactivo CRM"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Simuladores Interactivos por Industria'
                  : 'Interactive Industry Simulators'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Elige un rubro y navega las pantallas del CRM en vivo'
                  : 'Pick an industry and explore the live CRM screens'}
              </h2>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#7cb342]/30 bg-[#7cb342]/10 px-3 py-1.5 text-xs font-semibold text-[#1e3a2f] dark:text-[#99c047]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {lang === 'es'
                ? 'Demostración visual interactiva · Sin consumo de créditos'
                : 'Interactive visual demo · Zero credits consumed'}
            </span>
          </div>

          {/* Industry Selector Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {CRM_INDUSTRY_SIMULATORS.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.icon] || BriefcaseBusiness
              const active = ind.id === selectedIndustryId
              return (
                <button
                  key={ind.id}
                  id={`crm-industry-${ind.id}`}
                  type="button"
                  onClick={() => handleSelectIndustry(ind)}
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                    active
                      ? 'border-[#1e3a2f] bg-[#1e3a2f] text-white shadow-md dark:border-[#7cb342] dark:bg-[#14261f]'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-[#7cb342]/70 dark:border-slate-800 dark:bg-[#131e1a] dark:text-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-[#7cb342]/20 text-[#99c047]'
                            : 'bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide ${
                          active
                            ? 'bg-white/15 text-[#99c047]'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {ind.shortTag[lang]}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold">
                      {ind.name[lang]}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        active ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {ind.desc[lang]}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Interactive Simulator Console */}
          <div
            id="crm-simulator-console"
            className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#111c18]"
          >
            {/* Simulator Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#1e3a2f] px-5 py-3.5 text-white dark:border-slate-800 dark:bg-[#0c1511]">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#99c047]" />
                <span className="font-display text-sm font-bold">
                  CRM Fiumi · {industry.name[lang]}
                </span>
              </div>

              <button
                type="button"
                id="crm-sim-explain-ai"
                onClick={() =>
                  onAskAi({
                    service: `Simulador CRM · ${industry.name[lang]}`,
                    section: `Simulador CRM (${activeScreen})`,
                    proactiveMessage: buildScreenAiExplanation(industry, activeScreen),
                    openWidget: true,
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#7cb342] px-3 py-1.5 text-xs font-semibold text-[#0b110f] transition-colors hover:bg-[#99c047]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {lang === 'es' ? 'Explicar esta pantalla con IA' : 'Explain this screen with AI'}
                </span>
              </button>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left Module Sidebar */}
              <aside className="border-b border-slate-200 bg-[#f8fafc] p-3 lg:col-span-3 lg:border-r lg:border-b-0 dark:border-slate-800 dark:bg-[#0c1411]">
                <p className="px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'es' ? 'Módulos del CRM' : 'CRM Modules'}
                </p>
                <nav className="mt-1 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                  {screens.map((scr) => {
                    const Icon = scr.icon
                    const active = activeScreen === scr.id
                    return (
                      <button
                        key={scr.id}
                        id={`crm-screen-${scr.id}`}
                        type="button"
                        onClick={() => handleSelectScreen(scr.id)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#1e3a2f] text-white shadow-2xs dark:bg-[#7cb342] dark:text-[#0b110f]'
                            : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{scr.label}</span>
                      </button>
                    )
                  })}
                </nav>
              </aside>

              {/* Right Interactive Screen Content */}
              <div className="p-5 sm:p-6 lg:col-span-9">
                {/* SCREEN 1: Calls & Metrics */}
                {activeScreen === 'calls' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {lang === 'es' ? 'Llamadas recibidas y métricas' : 'Inbound calls & metrics'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {lang === 'es'
                            ? 'Monitoreo diario de llamadas atendidas, tiempos de respuesta y actividad reciente.'
                            : 'Daily monitoring of answered calls, response speed, and recent voice activity.'}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#7cb342]/12 px-2.5 py-1 text-xs font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                        <BarChart3 className="h-3.5 w-3.5" />
                        {lang === 'es' ? 'Sincronización en vivo' : 'Real-time sync'}
                      </span>
                    </div>

                    {/* 4 KPI Summary Cards */}
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: lang === 'es' ? 'Llamadas hoy' : 'Calls today', val: industry.metrics.callsToday },
                        { label: lang === 'es' ? 'Tasa de atención' : 'Answer rate', val: industry.metrics.answeredRate },
                        { label: lang === 'es' ? 'Tiempo respuesta' : 'Avg response', val: industry.metrics.avgResponse },
                        { label: lang === 'es' ? 'Recuperadas IA' : 'AI recovered', val: industry.metrics.recoveredMissed },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-slate-200 bg-[#f8fafc] p-3.5 dark:border-slate-800 dark:bg-[#0c1411]"
                        >
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {kpi.label}
                          </div>
                          <div className="mt-1 font-display text-xl font-extrabold text-[#1e3a2f] dark:text-[#99c047]">
                            {kpi.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Weekly Call Volume Bar Chart */}
                    <div className="mt-5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0c1411]">
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {lang === 'es' ? 'Volumen de llamadas por día' : 'Daily call volume'}
                      </div>
                      <div className="mt-4 flex h-28 items-end gap-3">
                        {industry.metrics.dailyBars.map((bar) => (
                          <div key={bar.day} className="flex flex-1 flex-col items-center gap-1.5">
                            <div className="flex h-20 w-full items-end">
                              <div
                                className="w-full rounded-t-md bg-[#1e3a2f] transition-all duration-500 dark:bg-[#7cb342]"
                                style={{ height: `${bar.val}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {bar.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Calls Table */}
                    <div className="mt-5 space-y-2">
                      {industry.recentCalls.map((call) => (
                        <div
                          key={call.caller}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-[#131e1a]"
                        >
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">
                              {call.caller}
                            </div>
                            <div className="text-slate-500 dark:text-slate-400">
                              {call.topic[lang]}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-slate-500 dark:text-slate-400">
                              {call.duration}
                            </span>
                            <span className="rounded-md bg-[#7cb342]/15 px-2 py-0.5 font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                              {call.status[lang]}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCREEN 2: Contacts & Partners */}
                {activeScreen === 'contacts' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {lang === 'es' ? 'Gestión de contactos y socios' : 'Contacts & partners directory'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {lang === 'es'
                            ? 'Filtra clientes, pacientes o socios con su historial y etiquetas asociadas.'
                            : 'Filter clients, patients, or partners with their recent history and assigned tags.'}
                        </p>
                      </div>
                      <div className="relative w-full sm:w-60">
                        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="search"
                          value={contactSearch}
                          onChange={(e) => setContactSearch(e.target.value)}
                          placeholder={lang === 'es' ? 'Buscar contacto...' : 'Search contact...'}
                          className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      {filteredContacts.map((c) => (
                        <div
                          key={c.id}
                          className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0c1411]"
                        >
                          <div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white">
                              {c.name}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-300">
                              {c.role[lang]} · {c.phone}
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {c.tags.map((tg) => (
                                <span
                                  key={tg}
                                  className="rounded-md bg-[#1e3a2f]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/18 dark:text-[#99c047]"
                                >
                                  #{tg}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 sm:text-right dark:text-slate-400">
                            <span className="block text-[10.5px] uppercase tracking-wide">
                              {lang === 'es' ? 'Última actividad' : 'Last activity'}
                            </span>
                            <strong className="text-slate-800 dark:text-slate-200">
                              {c.lastVisit[lang]}
                            </strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCREEN 3: Interactive Tags */}
                {activeScreen === 'tags' && (
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {lang === 'es' ? 'Etiquetas y segmentación inteligente' : 'Tags & smart segmentation'}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'es'
                        ? 'Crea etiquetas personalizadas para clasificar tus contactos y activar seguimientos automáticos.'
                        : 'Create custom tags to classify contacts and trigger automated follow-ups.'}
                    </p>

                    <form onSubmit={handleAddTag} className="mt-5 flex flex-wrap gap-2">
                      <input
                        id="crm-new-tag-input"
                        type="text"
                        value={newTagInput}
                        onChange={(e) => setNewTagInput(e.target.value)}
                        placeholder={
                          lang === 'es'
                            ? 'Ej. Cliente Preferencial, Revisión Anual...'
                            : 'e.g. Priority Client, Annual Checkup...'
                        }
                        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-100"
                      />
                      <button
                        id="crm-add-tag-btn"
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{lang === 'es' ? 'Agregar etiqueta' : 'Add tag'}</span>
                      </button>
                    </form>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {allTags.map((tg) => {
                        const active = selectedTagFilter === tg
                        return (
                          <button
                            key={tg}
                            type="button"
                            onClick={() =>
                              setSelectedTagFilter((prev) => (prev === tg ? '' : tg))
                            }
                            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#1e3a2f] bg-[#1e3a2f] text-white dark:border-[#7cb342] dark:bg-[#7cb342] dark:text-[#0b110f]'
                                : 'border-slate-200 bg-[#f8fafc] text-slate-700 hover:border-[#7cb342] dark:border-slate-700 dark:bg-[#0c1411] dark:text-slate-200'
                            }`}
                          >
                            #{tg}
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0c1411] dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">
                        {lang === 'es' ? 'Total de etiquetas activas:' : 'Total active tags:'}{' '}
                        {allTags.length}
                      </strong>
                      <p className="mt-1">
                        {lang === 'es'
                          ? 'Cada etiqueta puede disparar recordatorios, encuestas o asignaciones automáticas a un asesor.'
                          : 'Each tag can automatically trigger reminders, surveys, or assignment to a specialized advisor.'}
                      </p>
                    </div>
                  </div>
                )}

                {/* SCREEN 4: Bot Q&A Configuration */}
                {activeScreen === 'bot-qa' && (
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {lang === 'es'
                        ? 'Configuración de preguntas y respuestas del Bot'
                        : 'AI Assistant Q&A configuration'}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'es'
                        ? 'Actualiza en segundos las respuestas frecuentes que tu asistente IA entrega a tus clientes 24/7.'
                        : 'Update the exact FAQ answers your 24/7 AI assistant shares with customers in seconds.'}
                    </p>

                    <form
                      onSubmit={handleAddQA}
                      className="mt-5 space-y-2.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0c1411]"
                    >
                      <input
                        id="crm-qa-question"
                        type="text"
                        value={newQuestion}
                        onChange={(e) => setNewQuestion(e.target.value)}
                        placeholder={
                          lang === 'es'
                            ? 'Nueva pregunta frecuente (ej. ¿Aceptan convenios o pagos con tarjeta?)'
                            : 'New frequent question (e.g. Do you accept card payments?)'
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-100"
                      />
                      <textarea
                        id="crm-qa-answer"
                        rows={2}
                        value={newAnswer}
                        onChange={(e) => setNewAnswer(e.target.value)}
                        placeholder={
                          lang === 'es'
                            ? 'Respuesta exacta que dará tu asistente...'
                            : 'Exact answer your assistant should give...'
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1e3a2f] focus:outline-none dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-100"
                      />
                      <button
                        id="crm-add-qa-btn"
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'es' ? 'Guardar respuesta en el Bot' : 'Save Bot Answer'}
                        </span>
                      </button>
                    </form>

                    <div className="mt-5 space-y-3">
                      {allQA.map((qa) => (
                        <div
                          key={qa.id}
                          className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#131e1a]"
                        >
                          <div className="text-xs font-bold text-[#1e3a2f] dark:text-[#99c047]">
                            {qa.question[lang]}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {qa.answer[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core CRM Advantages Cards */}
      <section
        data-proactive-section="Capacidades CRM"
        className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {CRM_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || MessageSquareText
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
                              ? `Veo que te interesa "${pillar.title.es}". Cuéntame de qué sector es tu negocio y diseñamos una demostración adaptada a tus procesos.`
                              : `I see you are interested in "${pillar.title.en}". Share your industry and we will tailor a live demonstration to your workflows.`,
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

      {/* CRM Inquiry Form (Zero pricing / plan language) */}
      <section
        id="crm-contact-form"
        data-proactive-section="Formulario CRM"
        className="scroll-mt-20 border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131e1a]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'CRM Diseñado para tu Industria' : 'CRM Tailored to Your Industry'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Solicita una demostración de CRM personalizado para tu negocio'
                : 'Request a custom CRM demonstration for your business'}
            </h2>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={crmOptions[0]}
                customServiceOptions={crmOptions}
                serviceFieldLabel={lang === 'es' ? 'Industria / Enfoque CRM' : 'CRM Industry Scope'}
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
