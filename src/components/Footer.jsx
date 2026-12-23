import { Phone, Mail, MapPin } from 'lucide-react'
import { CONTACT_INFO } from '../data/translations'

export default function Footer({ t, onOpenContact, onOpenServiceModal, onNavigate }) {
  const quickServices = [
    { id: 'footer-srv-call-center', label: t.footer.quickServices.callCenter, type: 'route', path: '/call-center' },
    { id: 'footer-srv-chat-multiagente', label: t.footer.quickServices.chatMultiagente, type: 'route', path: '/chat-multiagente' },
    { id: 'footer-srv-chatbot', label: t.footer.quickServices.chatbot, type: 'route', path: '/chatbot' },
    { id: 'footer-srv-llamadas-ia', label: t.footer.quickServices.llamadasIa, type: 'route', path: '/llamadas-ia' },
    { id: 'footer-srv-mensajeria-masiva', label: t.footer.quickServices.mensajeriaMasiva, type: 'route', path: '/mensajeria' },
    { id: 'footer-srv-b2b', label: t.footer.quickServices.b2b, type: 'route', path: '/b2b' },
    { id: 'footer-srv-crm', label: t.footer.quickServices.crmPersonalizado, type: 'route', path: '/crm' },
    { id: 'footer-srv-apps-web', label: t.nav.appsWeb, type: 'route', path: '/apps-web' },
    { id: 'footer-srv-blog', label: t.footer.quickServices.blog, type: 'route', path: '/blog' },
  ]

  return (
    <footer className="bg-[#1e3a2f] text-slate-200 dark:bg-[#070c0a] dark:border-t dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 lg:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_0.8fr_0.95fr_1.2fr] lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/')
              }}
              className="inline-flex items-center rounded-lg bg-white/95 px-3 py-1.5"
              aria-label="Fiumi Connect"
            >
              <img
                src="./images/brand/logo-fiumi.png"
                alt="Fiumi Connect"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t.footer.description}
            </p>

            {/* Social links */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-[#99c047] hover:text-[#99c047]"
              >
                Facebook
              </a>
              <a
                href={CONTACT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-[#99c047] hover:text-[#99c047]"
              >
                Instagram
              </a>
              <a
                href={CONTACT_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-[#99c047] hover:text-[#99c047]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick-Access Services column (in-page route or informative modal) */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {quickServices.map((item) => (
                <li key={item.id}>
                  {item.type === 'route' ? (
                    <a
                      id={item.id}
                      href={`#${item.path}`}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(item.path)
                      }}
                      className="transition-colors hover:text-[#99c047]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      id={item.id}
                      type="button"
                      onClick={() => onOpenServiceModal(item.serviceId)}
                      className="cursor-pointer text-left transition-colors hover:text-[#99c047]"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t.footer.companyTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="cursor-pointer transition-colors hover:text-[#99c047]"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'soluciones')}
                  className="cursor-pointer transition-colors hover:text-[#99c047]"
                >
                  {t.nav.solutions}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'clientes')}
                  className="cursor-pointer transition-colors hover:text-[#99c047]"
                >
                  {t.nav.clients}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact('')}
                  className="cursor-pointer transition-colors hover:text-[#99c047]"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Enlaces (Legal) */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={CONTACT_INFO.legal.privacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#99c047]"
                >
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.legal.terms}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#99c047]"
                >
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>

          {/* Real contact info */}
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#99c047]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#99c047]" />
                  <span>
                    <strong className="block text-xs font-medium text-slate-400">
                      {t.footer.phoneLabel}
                    </strong>
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#99c047]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#99c047]" />
                  <span>
                    <strong className="block text-xs font-medium text-slate-400">
                      {t.footer.emailLabel}
                    </strong>
                    {CONTACT_INFO.email}
                  </span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#99c047]" />
                <span>
                  <strong className="block text-xs font-medium text-slate-400">
                    {t.footer.locationLabel}
                  </strong>
                  {CONTACT_INFO.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p>fiumiconnect.com · {CONTACT_INFO.location}</p>
        </div>
      </div>
    </footer>
  )
}
