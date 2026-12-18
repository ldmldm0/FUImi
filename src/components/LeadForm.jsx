import { useEffect, useState } from 'react'
import { CheckCircle2, Loader2, AlertCircle, Send } from 'lucide-react'
import { SERVICES } from '../data/services'
import { CONTACT_INFO } from '../data/translations'
import { submitContactWebhook } from '../utils/webhook'

export default function LeadForm({
  lang,
  t,
  initialService = '',
  customServiceOptions = null,
  serviceFieldLabel = '',
  seccion = 'Contacto / Demo',
  idPrefix = 'lead',
}) {
  const [nombre, setNombre] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [servicio, setServicio] = useState(initialService)
  const [mensaje, setMensaje] = useState('')
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initialService) {
      setServicio(initialService)
    }
  }, [initialService])

  const baseOptions =
    Array.isArray(customServiceOptions) && customServiceOptions.length > 0
      ? customServiceOptions
      : SERVICES.map((s) => s.title[lang])
  const serviceOptions =
    initialService && !baseOptions.includes(initialService)
      ? [initialService, ...baseOptions]
      : baseOptions
  const otherLabel = lang === 'es' ? 'Varias soluciones / Asesoría integral' : 'Multiple solutions / Full advisory'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!nombre.trim() || !email.trim() || !telefono.trim() || !acceptedPrivacy) {
      setError(t.form.validationRequired)
      return
    }

    setSubmitting(true)
    try {
      const res = await submitContactWebhook({
        nombre,
        empresa,
        email,
        telefono,
        servicio: servicio || otherLabel,
        que_vende: mensaje,
        idioma: lang,
        seccion,
      })

      if (res && res.ok) {
        setSuccess(true)
        setNombre('')
        setEmpresa('')
        setEmail('')
        setTelefono('')
        setServicio('')
        setMensaje('')
      } else {
        setError(t.form.errorGeneric)
      }
    } catch {
      setError(t.form.errorGeneric)
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-[#7cb342]/40 bg-[#7cb342]/10 p-6 text-center dark:border-[#7cb342]/40 dark:bg-[#7cb342]/12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342] dark:text-[#0b110f]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h4 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
          {t.form.successTitle}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.form.successBody}
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          {t.form.sendAnother}
        </button>
      </div>
    )
  }

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#7cb342]/30 focus:outline-none dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#99c047]'

  const labelClass = 'block text-xs font-semibold text-slate-700 dark:text-slate-200'

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            {t.form.nameLabel} *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder={t.form.namePlaceholder}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-company`} className={labelClass}>
            {t.form.companyLabel}
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            placeholder={t.form.companyPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelClass}>
            {t.form.emailLabel} *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.form.emailPlaceholder}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
            {t.form.phoneLabel} *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder={t.form.phonePlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-service`} className={labelClass}>
          {serviceFieldLabel || t.form.serviceLabel}
        </label>
        <select
          id={`${idPrefix}-service`}
          value={servicio}
          onChange={(e) => setServicio(e.target.value)}
          className={inputClass}
        >
          <option value="">{t.form.servicePlaceholder}</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
          <option value={otherLabel}>{otherLabel}</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelClass}>
          {t.form.messageLabel}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={3}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder={t.form.messagePlaceholder}
          className={inputClass}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
        <input
          id={`${idPrefix}-privacy`}
          type="checkbox"
          checked={acceptedPrivacy}
          onChange={(e) => setAcceptedPrivacy(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#1e3a2f] dark:accent-[#7cb342]"
        />
        <span>
          {t.form.privacyPrefix}{' '}
          <a
            href={CONTACT_INFO.legal.privacy}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1e3a2f] underline hover:text-[#558b2f] dark:text-[#99c047]"
          >
            {t.form.privacyLink}
          </a>{' '}
          {t.form.privacySuffix}
        </span>
      </label>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        id={`${idPrefix}-submit`}
        type="submit"
        disabled={submitting}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#2d351f] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{t.form.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{t.form.submit}</span>
          </>
        )}
      </button>
    </form>
  )
}
