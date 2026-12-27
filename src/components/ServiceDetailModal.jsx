import { useEffect } from 'react'
import { X, CheckCircle2, Sparkles, ArrowRight, ExternalLink } from 'lucide-react'
import { SERVICE_ID_TO_ROUTE } from '../utils/router'

export default function ServiceDetailModal({
  service,
  lang,
  t,
  onClose,
  onOpenContact,
  onAskAi,
  onNavigate,
}) {
  useEffect(() => {
    if (!service) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [service, onClose])

  if (!service) return null

  const targetRoute = SERVICE_ID_TO_ROUTE[service.id] || '/'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#111c18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#558b2f] dark:text-[#99c047]">
              {service.badge[lang]}
            </span>
            <h3
              id="service-modal-title"
              className="mt-1 font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
            >
              {service.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.services.close}
            className="inline-flex h-8.5 w-8.5 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="fiumi-scroll overflow-y-auto px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {service.fullOverview[lang]}
          </p>

          {/* Key Specs */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {t.services.modalTitleSpecs}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {service.specs[lang].map((spec) => (
                <span
                  key={spec}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Technical Capabilities */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {t.services.modalTitleCapabilities}
            </h4>
            <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
              {service.capabilities[lang].map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200/80 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0d1512]"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7cb342]" />
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                      {cap.title}
                    </h5>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer: Consultar con IA + Solicitar demo + Ver más detallado */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-[#0c1411]">
          <button
            type="button"
            onClick={() => {
              onClose()
              onAskAi({
                service: service.title[lang],
                section: service.title[lang],
                proactiveMessage:
                  lang === 'es'
                    ? `Veo que te interesa ${service.title.es}. ¿Te gustaría conocer cómo lo adaptamos a tu volumen actual y revisar una cotización estimada?`
                    : `I see you are interested in ${service.title.en}. Would you like to see how we tailor it to your current volume and review an estimate?`,
              })
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-[#99c047]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#7cb342]" />
            <span>{t.services.modalCtaAi}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose()
                onOpenContact(service.title[lang])
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <span>{t.services.modalCtaDemo}</span>
            </button>

            <button
              id="service-modal-full-detail-btn"
              type="button"
              onClick={() => {
                onClose()
                onNavigate(targetRoute)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
            >
              <span>
                {targetRoute === '/crm'
                  ? lang === 'es'
                    ? 'Probar demos'
                    : 'Try live demos'
                  : t.services.viewFullDetail}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
