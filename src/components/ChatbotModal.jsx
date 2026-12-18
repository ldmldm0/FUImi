import { useEffect } from 'react'
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ListTree,
  ClipboardList,
  ShoppingBag,
  Wallet,
  Stethoscope,
  Plug,
} from 'lucide-react'

const ICON_MAP = {
  'list-tree': ListTree,
  'clipboard-list': ClipboardList,
  'shopping-bag': ShoppingBag,
  wallet: Wallet,
  stethoscope: Stethoscope,
}

export default function ChatbotModal({
  item,
  lang,
  t,
  onClose,
  onRequestInfo,
  onAskAi,
  showFullPageLink = false,
  onNavigateDetail,
}) {
  useEffect(() => {
    if (!item) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  const Icon = ICON_MAP[item.icon] || ListTree

  return (
    <div
      id="chatbot-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chatbot-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#111c18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#558b2f] dark:text-[#99c047]">
                <Plug className="h-3.5 w-3.5" />
                {item.integrationType[lang]} · {item.availability}
              </span>
              <h3
                id="chatbot-modal-title"
                className="mt-1 font-display text-lg font-extrabold leading-snug tracking-tight text-slate-900 sm:text-xl dark:text-white"
              >
                {item.title[lang]}
              </h3>
            </div>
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

        {/* Body */}
        <div className="fiumi-scroll overflow-y-auto px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {item.summary[lang]}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {item.useCases[lang].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200/80 bg-[#f8fafc] p-5 dark:border-slate-800 dark:bg-[#0d1512]">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              {t.callCenter.benefitsTitle}
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {item.benefits[lang].map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7cb342]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-[#0c1411]">
          <button
            type="button"
            onClick={() => {
              onClose()
              onAskAi({
                service: item.title[lang],
                section: 'Chatbot',
                proactiveMessage:
                  lang === 'es'
                    ? `Veo que te interesa el ${item.title.es}. ¿Quieres conocer tiempos de implementación, integraciones necesarias y recibir una estimación para tu empresa?`
                    : `I see you are interested in our ${item.title.en}. Would you like to review deployment timelines, integration needs, and an estimate for your company?`,
              })
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-[#99c047]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#7cb342]" />
            <span>{t.services.modalCtaAi}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {showFullPageLink && onNavigateDetail && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onNavigateDetail('/chatbot')
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1e3a2f]/30 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1e3a2f] transition-colors hover:bg-[#1e3a2f]/5 dark:border-[#99c047]/40 dark:bg-slate-800 dark:text-[#99c047]"
              >
                <span>{t.services.viewFullDetail}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onRequestInfo(item.title[lang])}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
            >
              <span>{t.callCenter.requestInfo}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
