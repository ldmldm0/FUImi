import { useEffect } from 'react'
import { X } from 'lucide-react'
import LeadForm from './LeadForm'

export default function ContactModal({ isOpen, initialService, lang, t, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111c18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#558b2f] dark:text-[#99c047]">
              {t.form.modalEyebrow}
            </p>
            <h3
              id="contact-modal-title"
              className="mt-1 font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {t.form.modalTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t.form.modalSubtitle}
            </p>
          </div>
          <button
            type="button"
            id="contact-modal-close"
            onClick={onClose}
            aria-label={t.services.close}
            className="inline-flex h-8.5 w-8.5 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="fiumi-scroll overflow-y-auto px-6 py-5">
          <LeadForm
            lang={lang}
            t={t}
            initialService={initialService}
            idPrefix="modal-lead"
          />
        </div>
      </div>
    </div>
  )
}
