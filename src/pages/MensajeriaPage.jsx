import { useState } from 'react'
import {
  ChevronRight,
  MessageSquareText,
  Volume2,
  MailCheck,
  Check,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { MESSAGING_CHANNELS } from '../data/phase2Services'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  'message-square-text': MessageSquareText,
  'volume-2': Volume2,
  'mail-check': MailCheck,
}

export default function MensajeriaPage({
  lang,
  t,
  onNavigate,
  onSelectPhase2Item,
  onAskAi,
  preselectedChannel = '',
}) {
  const [selectedChannel, setSelectedChannel] = useState(preselectedChannel)
  const effectiveService = preselectedChannel || selectedChannel
  const channelOptions = MESSAGING_CHANNELS.map((c) => c.serviceValue[lang])

  function scrollToForm(serviceName) {
    if (serviceName) setSelectedChannel(serviceName)
    const el = document.getElementById('mensajeria-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="Mensajería Masiva Hero"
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
              {t.nav.mensajeria}
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es'
                ? 'SMS Doble Vía · Audios Masivos · E-mail Masivo HTML'
                : 'Two-Way SMS · Mass Voice Drops · Bulk HTML Email'}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
              {lang === 'es'
                ? 'Mensajería masiva de alto impacto para conectar con miles de clientes en segundos.'
                : 'High-deliverability bulk messaging to reach thousands of customers in seconds.'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Envía recordatorios críticos, campañas comerciales, avisos de cartera o convocatorias mediante SMS (doble vía y enlaces directos a WhatsApp/web), llamadas automatizadas de audio y campañas de E-mail Masivo con analítica detallada.'
                : 'Deliver critical reminders, commercial promotions, billing alerts, or event invites via two-way SMS with WhatsApp/web links, automated voice broadcasts, and HTML email campaigns with full engagement tracking.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToForm('')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <span>
                  {lang === 'es' ? 'Cotizar envíos masivos' : 'Quote bulk messaging'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="mensajeria-hero-ai-btn"
                onClick={() =>
                  onAskAi({
                    service: 'Mensajería Masiva (SMS, Audios y Email)',
                    section: 'Subpágina Mensajería Masiva',
                    proactiveMessage:
                      lang === 'es'
                        ? 'Veo que estás evaluando nuestros canales de Mensajería Masiva (SMS doble vía, Audios masivos o E-mail Masivo). ¿Qué volumen de destinatarios estimas enviar para darte tarifas y recomendaciones?'
                        : 'I see you are evaluating our Bulk Messaging channels (two-way SMS, mass voice drops, or bulk HTML email). What recipient volume are you planning so I can share pricing options?',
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

      {/* The 3 Modern Messaging Channel Blocks */}
      <section
        data-proactive-section="Canales Mensajería Masiva"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {MESSAGING_CHANNELS.map((channel, index) => {
              const Icon = ICON_MAP[channel.icon] || MessageSquareText
              return (
                <article
                  key={channel.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/18">
                        <Icon className="h-5.5 w-5.5" />
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-300">
                        0{index + 1} · {channel.badge[lang]}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {channel.title[lang]}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {channel.shortDesc[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {channel.benefits[lang].map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-[13px] leading-snug text-slate-700 dark:text-slate-200"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7cb342]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`mensajeria-detail-${channel.id}`}
                      type="button"
                      onClick={() => onSelectPhase2Item(channel)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`mensajeria-ai-${channel.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: channel.serviceValue[lang],
                          section: 'Canales Mensajería Masiva',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa ${channel.title.es}. ¿Cuántos envíos planeas hacer al mes y necesitas que lo gestionemos por ti o acceso directo a plataforma?`
                              : `I see you are interested in ${channel.title.en}. What monthly send volume are you planning, and do you prefer managed campaigns or self-service platform access?`,
                        })
                      }
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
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

      {/* Messaging Contact Form with Exact Original Service Type Selector */}
      <section
        id="mensajeria-contact-form"
        data-proactive-section="Formulario Mensajería Masiva"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Consúltanos ahora' : 'Consult us now'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Cotiza tu campaña de Mensajería Masiva'
                : 'Request a Bulk Messaging Quote'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Selecciona el canal (SMS, Audios masivos o E-mail masivo) y compártenos tu volumen estimado.'
                : 'Select your channel (SMS, Mass Voice Drops, or Bulk Email) and share your estimated send volume.'}
            </p>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={effectiveService}
                customServiceOptions={channelOptions}
                serviceFieldLabel={lang === 'es' ? 'Tipo de Servicio' : 'Service Type'}
                seccion="Mensajería Masiva"
                idPrefix="mensajeria-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
