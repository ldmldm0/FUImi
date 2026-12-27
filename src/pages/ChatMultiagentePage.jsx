import { useState } from 'react'
import {
  ChevronRight,
  Layers,
  UserCheck,
  Eye,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Info,
  MessagesSquare,
} from 'lucide-react'
import {
  CHAT_MULTIAGENTE_PILLARS,
  CHAT_MULTIAGENTE_CHANNELS,
} from '../data/phase2Services'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  layers: Layers,
  'user-check': UserCheck,
  eye: Eye,
}

export default function ChatMultiagentePage({
  lang,
  t,
  onNavigate,
  onSelectPhase2Item,
  onAskAi,
}) {
  const [activeTab, setActiveTab] = useState('caracteristicas')

  const tabs = [
    {
      id: 'caracteristicas',
      label: lang === 'es' ? 'Características de Plataforma' : 'Platform Features',
      items:
        lang === 'es'
          ? [
              'Envío y recepción multimedia: texto, imágenes, emojis, audios, PDF, PowerPoint y geolocalización.',
              'Centralización multicanal: WhatsApp Oficial o Convencional más Instagram, Facebook Messenger y Chat Web.',
              'Distribución automática de carga entre todos los asesores conectados en línea.',
              'Respuestas automáticas de bienvenida y mensajes personalizados fuera de horario.',
              'Integración nativa con Chatbot Menú y Bot de Encuesta de satisfacción al cierre.',
              'Publicación de estados de WhatsApp, servicio 24×7 y control de horarios de agentes.',
            ]
          : [
              'Full multimedia messaging: text, images, emojis, audio notes, PDF, PowerPoint, and geolocation.',
              'Omnichannel inbox: Official or Conventional WhatsApp plus Instagram, Facebook Messenger, and Web Chat.',
              'Automatic workload distribution across all online advisors in real time.',
              'Automated welcome greetings and customizable after-hours auto-replies.',
              'Native integration with Menu Chatbot and automated post-chat CSAT survey bot.',
              'WhatsApp status publishing, 24/7 operation, and advisor shift schedule controls.',
            ],
    },
    {
      id: 'agente',
      label: lang === 'es' ? 'Consola del Agente' : 'Agent Workspace',
      items:
        lang === 'es'
          ? [
              'Tablero individual de estadísticas y rendimiento diario.',
              'Indicador en tiempo real de conversaciones pendientes y asesores activos.',
              'Transferencia fluida de conversaciones hacia otros asesores o departamentos.',
              'Pausa de sesión controlada y programación de conversaciones para seguimiento.',
              'Biblioteca compartida de respuestas rápidas y biblioteca de archivos frecuentes.',
              'Cierre con calificación de gestión y agenda corporativa de contactos.',
            ]
          : [
              'Individual KPI statistics panel for daily advisor performance.',
              'Real-time pending queue counter and live online colleague indicators.',
              'Seamless conversation transfers to other advisors or specialized teams.',
              'Controlled session pause states and scheduled customer follow-up reminders.',
              'Shared library of quick replies and frequently sent documents/catalogs.',
              'Structured closing disposition tags and built-in corporate contact directory.',
            ],
    },
    {
      id: 'supervisor',
      label: lang === 'es' ? 'Panel de Supervisor en Vivo' : 'Live Supervisor Panel',
      items:
        lang === 'es'
          ? [
              'Tablero ejecutivo con estadísticas consolidadas en tiempo real.',
              'Monitoreo en línea de conversaciones activas de todos los agentes.',
              'Transferencia directa de conversaciones entre agentes desde supervisión.',
              'Detalle de asesores conectados, conversaciones sin leer e indicador de carga por agente.',
              'Reporte de calificación de cierre y control de horarios de los agentes.',
              'Configuración ilimitada de tipificaciones, control de seguimientos programados y estados de WhatsApp.',
            ]
          : [
              'Executive dashboard with consolidated real-time operational statistics.',
              'Live monitoring of active conversations across every connected advisor.',
              'Direct supervisor chat reassignment between team members at any moment.',
              'Live view of online advisors, unread queues, and per-agent workload metrics.',
              'Closing disposition reports and full shift schedule compliance tracking.',
              'Unlimited disposition categories, follow-up oversight, and WhatsApp status management.',
            ],
    },
  ]

  const currentTab = tabs.find((tb) => tb.id === activeTab) || tabs[0]

  function scrollToChatForm() {
    const el = document.getElementById('chat-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="Chat Multiagente Hero"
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
              {t.nav.chatMultiagente}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Plataforma Multichat · WhatsApp Oficial / Convencional + Redes'
                  : 'Omnichannel Multichat · Official / Conventional WhatsApp + Social'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
                {lang === 'es'
                  ? 'Centraliza WhatsApp y canales digitales en un solo panel multiagente.'
                  : 'Centralize WhatsApp and digital channels inside one multi-agent hub.'}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Nuestra plataforma Multichat centraliza conversaciones de WhatsApp, Instagram, Facebook, web y canales adicionales, asignándolas automáticamente mediante distribución de carga a múltiples asesores en línea con supervisión y métricas en tiempo real.'
                  : 'Our Multichat platform centralizes conversations from WhatsApp, Instagram, Facebook, web chat, and more—routing them automatically via load balancing to online advisors with real-time supervision and metrics.'}
              </p>

              {/* Supported Channels Strip */}
              <div className="mt-6 flex flex-wrap gap-2">
                {CHAT_MULTIAGENTE_CHANNELS.map((ch) => (
                  <span
                    key={ch.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs dark:border-slate-700/80 dark:bg-[#131e1a] dark:text-slate-200"
                  >
                    <MessagesSquare className="h-3.5 w-3.5 text-[#7cb342]" />
                    <span>{ch.name}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToChatForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Agendar demo de Chat Multiagente' : 'Book a Multi-Agent Chat demo'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="chat-hero-ai-btn"
                  onClick={() =>
                    onAskAi({
                      service: 'Chat Multiagente',
                      section: 'Subpágina Chat Multiagente',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que estás revisando nuestra Plataforma Multiagente y de WhatsApp. ¿Cuántos asesores atenderán tus chats y prefieres WhatsApp Oficial Corporativo o línea convencional?'
                          : 'I see you are exploring our Multi-Agent & WhatsApp Platform. How many advisors will manage chats, and do you prefer Official Corporate WhatsApp or a conventional line?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#1e3a2f] p-5 text-white shadow-xl dark:border-slate-800 dark:bg-[#121f1a]">
                <div className="overflow-hidden rounded-xl bg-white/95 p-3">
                  <img
                    src="./images/media/chat-multiagente.png"
                    alt="Plataforma Chat Multiagente Fiumi Connect"
                    className="max-h-56 w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/6 px-4 py-3">
                  <div className="text-xs">
                    <div className="font-semibold text-[#99c047]">
                      {lang === 'es' ? 'Canales unificados en vivo' : 'Live unified channels'}
                    </div>
                    <p className="mt-0.5 text-slate-200/85">
                      {lang === 'es'
                        ? 'Distribución automática + monitoreo de supervisor'
                        : 'Auto load balancing + live supervisor view'}
                    </p>
                  </div>
                  <img
                    src="./images/media/chat-channels.png"
                    alt="Canales Chat Multiagente"
                    className="h-9 w-auto rounded bg-white/95 px-2 py-1 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Clickable Pillar Cards (Modal Summary + Ask AI) */}
      <section
        data-proactive-section="Pilares Chat Multiagente"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Arquitectura Operativa' : 'Operational Architecture'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es'
                ? 'Control total para asesores y supervisores en un mismo lugar'
                : 'Complete control for advisors and supervisors in one workspace'}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CHAT_MULTIAGENTE_PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon] || Layers
              return (
                <article
                  key={pillar.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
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

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`chat-pillar-${pillar.id}`}
                      type="button"
                      onClick={() => onSelectPhase2Item(pillar)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: `Chat Multiagente — ${pillar.title[lang]}`,
                          section: 'Pilares Chat Multiagente',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa ${pillar.title.es} en Chat Multiagente. ¿Quieres ver una demo en vivo de esta vista y conocer nuestros planes por asesor?`
                              : `I see you are interested in ${pillar.title.en} for Multi-Agent Chat. Would you like a live demo and per-agent pricing?`,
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

          {/* Interactive Role Breakdown (Características / Agente / Supervisor) */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131e1a]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
              <div className="flex flex-wrap gap-2" role="tablist">
                {tabs.map((tb) => {
                  const active = tb.id === activeTab
                  return (
                    <button
                      key={tb.id}
                      id={`chat-tab-${tb.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tb.id)}
                      className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-300'
                      }`}
                    >
                      {tb.label}
                    </button>
                  )
                })}
              </div>
              <span className="text-xs font-semibold text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Incluido en la plataforma' : 'Included in platform'}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {currentTab.items.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#f8fafc] p-4 dark:border-slate-800/80 dark:bg-[#0d1512]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7cb342]" />
                  <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Technical transparency note from real Fiumi Connect spec */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#0b120f] dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7cb342]" />
              <p>
                {lang === 'es'
                  ? 'Consideraciones técnicas: puedes implementar tu número de WhatsApp existente en línea Oficial o Convencional; una vez asociado a la plataforma multiagente no se utiliza en la app WhatsApp personal/Business. La línea multiagente opera por mensajería (no recibe llamadas de voz de WhatsApp ni tarjetas de contacto nativas).'
                  : 'Technical notes: you can onboard your existing phone number via Official or Conventional WhatsApp; once connected to the multi-agent hub it operates exclusively inside the platform (not simultaneously on personal/Business mobile apps) and focuses on messaging rather than WhatsApp voice calls.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo & Contact Form */}
      <section
        id="chat-contact-form"
        data-proactive-section="Formulario Chat Multiagente"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'No esperes más' : 'Get started today'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Agenda una demo de Chat Multiagente'
                : 'Schedule a live Multi-Agent Chat demo'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Conoce en vivo las funcionalidades para agentes, métricas de supervisor y conexión con WhatsApp y redes.'
                : 'See live advisor queues, supervisor analytics, and omnichannel routing in action.'}
            </p>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={lang === 'es' ? 'Chat Multiagente' : 'Multi-Agent Chat'}
                seccion="Chat Multiagente"
                idPrefix="chat-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
