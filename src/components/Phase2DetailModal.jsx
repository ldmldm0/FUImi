import { useEffect } from 'react'
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Layers,
  UserCheck,
  Eye,
  MessageSquareText,
  Volume2,
  MailCheck,
  SearchCheck,
  PhoneCall,
  ShieldCheck,
  Headphones,
  Wrench,
  CalendarHeart,
  CalendarCheck,
  Filter,
  Wallet,
  ShoppingBag,
} from 'lucide-react'

const ICON_MAP = {
  layers: Layers,
  'user-check': UserCheck,
  eye: Eye,
  'message-square-text': MessageSquareText,
  'volume-2': Volume2,
  'mail-check': MailCheck,
  'search-check': SearchCheck,
  'phone-call': PhoneCall,
  'shield-check': ShieldCheck,
  headphones: Headphones,
  wrench: Wrench,
  'calendar-heart': CalendarHeart,
  'calendar-check': CalendarCheck,
  filter: Filter,
  wallet: Wallet,
  'shopping-bag': ShoppingBag,
}

export default function Phase2DetailModal({
  item,
  lang,
  t,
  currentRoute,
  onClose,
  onRequestInfo,
  onAskAi,
  onNavigate,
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

  const Icon = ICON_MAP[item.icon] || Layers
  const showFullRouteBtn = Boolean(item.fullRoute && currentRoute !== item.fullRoute)
  const serviceLabel = item.serviceValue ? item.serviceValue[lang] : item.title[lang]

  return (
    <div
      id="phase2-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="phase2-modal-title"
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
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#558b2f] dark:text-[#99c047]">
                {item.badge[lang]}
              </span>
              <h3
                id="phase2-modal-title"
                className="mt-1 font-display text-lg font-extrabold leading-snug tracking-tight text-slate-900 sm:text-xl dark:text-white"
              >
                {item.title[lang]}
              </h3>
            </div>
          </div>

          <button
            type="button"
            id="phase2-modal-close"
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

          {item.highlights && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.highlights[lang].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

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
                service: serviceLabel,
                section: item.badge[lang],
                proactiveMessage:
                  lang === 'es'
                    ? `Veo que te interesa ${item.title.es}. ¿Te gustaría conocer el alcance, tiempos de implementación o agendar una demostración personalizada?`
                    : `I see you are interested in ${item.title.en}. Would you like to explore scope, implementation timelines, or book a tailored demo?`,
              })
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-[#99c047]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#7cb342]" />
            <span>{t.services.modalCtaAi}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {showFullRouteBtn && onNavigate && (
              <button
                id="phase2-modal-full-detail"
                type="button"
                onClick={() => {
                  onClose()
                  onNavigate(item.fullRoute)
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1e3a2f]/30 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1e3a2f] transition-colors hover:bg-[#1e3a2f]/5 dark:border-[#99c047]/40 dark:bg-slate-800 dark:text-[#99c047]"
              >
                <span>{t.services.viewFullDetail}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              id="phase2-modal-request-info"
              type="button"
              onClick={() => onRequestInfo(serviceLabel)}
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
