import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '../data/translations'
import LeadForm from './LeadForm'

export default function ContactSection({ lang, t, initialService = '' }) {
  return (
    <section
      id="contacto"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-18 sm:py-22 dark:border-slate-800/80 dark:bg-[#0b110f]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left direct channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {t.contactSection.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.contactSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t.contactSection.subtitle}
            </p>

            <div className="mt-8 space-y-3.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                {t.contactSection.directChannelsTitle}
              </p>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 transition-colors hover:border-[#7cb342]/70 dark:border-slate-800 dark:bg-[#121c18]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    WhatsApp / Teléfono
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {CONTACT_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 transition-colors hover:border-[#7cb342]/70 dark:border-slate-800 dark:bg-[#121c18]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {CONTACT_INFO.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#121c18]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/20">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.footer.locationLabel}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {CONTACT_INFO.location}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.contactSection.hoursLabel}
                  </div>
                </div>
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 pt-1 text-xs font-semibold text-[#1e3a2f] hover:text-[#558b2f] dark:text-[#99c047]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right inline contact/demo form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {t.contactSection.formTitle}
              </h3>
              <div className="mt-5">
                <LeadForm
                  lang={lang}
                  t={t}
                  initialService={initialService}
                  idPrefix="footer-lead"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
