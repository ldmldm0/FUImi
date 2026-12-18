import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/translations'

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
      </svg>
    )
  }
  if (type === 'instagram') {
    return (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm0 7.9A3.1 3.1 0 1 1 15.1 12 3.1 3.1 0 0 1 12 15.1zm6.1-8.1a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1zM21.2 8a5.8 5.8 0 0 0-1.6-4.1A5.8 5.8 0 0 0 15.5 2.3C14 2.2 10 2.2 8.5 2.3A5.8 5.8 0 0 0 4.4 3.9 5.8 5.8 0 0 0 2.8 8c-.1 1.5-.1 5.5 0 7a5.8 5.8 0 0 0 1.6 4.1 5.8 5.8 0 0 0 4.1 1.6c1.5.1 5.5.1 7 0a5.8 5.8 0 0 0 4.1-1.6 5.8 5.8 0 0 0 1.6-4.1c.1-1.5.1-5.5 0-7zm-2 8.7a3.2 3.2 0 0 1-1.8 1.8c-1.2.5-4.2.4-5.4.4s-4.2.1-5.4-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.2-.4-4.2-.4-5.4s-.1-4.2.4-5.4a3.2 3.2 0 0 1 1.8-1.8c1.2-.5 4.2-.4 5.4-.4s4.2-.1 5.4.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.2.4 4.2.4 5.4s.1 4.2-.4 5.4z" />
      </svg>
    )
  }
  return (
    <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13c0-3.1-1.7-4.8-4.2-4.8a3.6 3.6 0 0 0-3.3 1.8V8.5H9.7V19H13v-5.6c0-1.5.7-2.4 2-2.4s1.9.9 1.9 2.4V19h3.4v-6z" />
    </svg>
  )
}

export default function Header({
  lang,
  setLang,
  theme,
  toggleTheme,
  t,
  currentRoute,
  onNavigate,
  onOpenContact,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Compact single-line 10-item menu (Testimonios removed per Phase 1 spec)
  const navItems = [
    { path: '/', label: t.nav.home, id: 'nav-inicio' },
    { path: '/call-center', label: t.nav.callCenter, id: 'nav-call-center' },
    { path: '/chat-multiagente', label: t.nav.chatMultiagente, id: 'nav-chat-multiagente' },
    { path: '/chatbot', label: t.nav.chatbot, id: 'nav-chatbot' },
    { path: '/llamadas-ia', label: t.nav.llamadasIa, id: 'nav-llamadas-ia' },
    { path: '/mensajeria', label: t.nav.mensajeria, id: 'nav-mensajeria' },
    { path: '/b2b', label: t.nav.b2b, id: 'nav-b2b' },
    { path: '/crm', label: t.nav.crm, id: 'nav-crm' },
    { path: '/apps-web', label: t.nav.appsWeb, id: 'nav-apps-web' },
    { path: '/blog', label: t.nav.blog, id: 'nav-blog' },
  ]

  function isActiveRoute(path) {
    if (path === '/blog') {
      return currentRoute === '/blog' || currentRoute === '/blog-article'
    }
    return currentRoute === path
  }

  function handleNavClick(path) {
    setMobileOpen(false)
    onNavigate(path)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800/90 dark:bg-[#0b110f]/95">
      {/* Slim corporate utility strip with real contact info */}
      <div className="hidden border-b border-slate-200/70 bg-[#1e3a2f] text-slate-100 md:block dark:border-slate-800 dark:bg-[#080d0b]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-1.5 text-xs lg:px-6">
          <div className="flex items-center gap-5 whitespace-nowrap">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-100/90 transition-colors hover:text-[#99c047]"
            >
              <Phone className="h-3.5 w-3.5 text-[#99c047]" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-1.5 text-slate-100/90 transition-colors hover:text-[#99c047]"
            >
              <Mail className="h-3.5 w-3.5 text-[#99c047]" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-200/80">
              <MapPin className="h-3.5 w-3.5 text-[#99c047]" />
              <span>{CONTACT_INFO.location}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Fiumi Connect"
              className="text-slate-200/80 transition-colors hover:text-[#99c047]"
            >
              <SocialIcon type="facebook" />
            </a>
            <a
              href={CONTACT_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Fiumi Connect"
              className="text-slate-200/80 transition-colors hover:text-[#99c047]"
            >
              <SocialIcon type="instagram" />
            </a>
            <a
              href={CONTACT_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Fiumi Connect"
              className="text-slate-200/80 transition-colors hover:text-[#99c047]"
            >
              <SocialIcon type="linkedin" />
            </a>
          </div>
        </div>
      </div>

      {/* Single-line primary navigation bar at 100% zoom */}
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:px-4 lg:px-5">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('/')
          }}
          className="flex shrink-0 items-center rounded-lg transition-opacity hover:opacity-90 dark:bg-white/95 dark:px-2 dark:py-0.5"
          aria-label="Fiumi Connect Inicio"
        >
          <img
            src="./images/brand/logo-fiumi.png"
            alt="Fiumi Connect"
            className="h-7 w-auto object-contain xl:h-8"
          />
        </a>

        {/* Desktop 10-item single-row navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden min-w-0 items-center gap-2 lg:flex xl:gap-3"
        >
          {navItems.map((item) => {
            const active = isActiveRoute(item.path)
            return (
              <a
                key={item.path}
                id={item.id}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.path)
                }}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap rounded-md px-1.5 py-1 text-[11.5px] font-medium transition-colors xl:px-2 xl:text-[12.5px] ${
                  active
                    ? 'bg-[#1e3a2f]/8 font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#1e3a2f] dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-[#99c047]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right controls — ES|EN, Theme Toggle, Demo CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* ES | EN Language Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800/80"
          >
            <button
              type="button"
              id="lang-es-btn"
              onClick={() => setLang('es')}
              className={`cursor-pointer rounded-md px-1.5 py-1 transition-colors xl:px-2 ${
                lang === 'es'
                  ? 'bg-[#1e3a2f] text-white shadow-xs dark:bg-[#7cb342] dark:text-[#0b110f]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              id="lang-en-btn"
              onClick={() => setLang('en')}
              className={`cursor-pointer rounded-md px-1.5 py-1 transition-colors xl:px-2 ${
                lang === 'en'
                  ? 'bg-[#1e3a2f] text-white shadow-xs dark:bg-[#7cb342] dark:text-[#0b110f]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-[#99c047]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#1e3a2f]" />
            )}
          </button>

          {/* Request Demo Button */}
          <button
            type="button"
            id="header-demo-btn"
            onClick={() => onOpenContact('')}
            className="hidden cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-[#1e3a2f] px-3 py-1.5 text-[12px] font-semibold text-white shadow-xs transition-all hover:bg-[#2d351f] sm:inline-flex xl:px-3.5 xl:py-2 xl:text-[12.5px] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
          >
            <span>{t.nav.requestDemo}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            id="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden dark:border-slate-800 dark:bg-[#0f1814]">
          <nav className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const active = isActiveRoute(item.path)
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.path)
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#1e3a2f]/10 font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]'
                      : 'text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenContact('')
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1e3a2f] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#7cb342] dark:text-[#0b110f]"
            >
              <span>{t.nav.requestDemo}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="mt-3 flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <a href={CONTACT_INFO.phoneHref} className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#7cb342]" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a href={CONTACT_INFO.emailHref} className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#7cb342]" />
                {CONTACT_INFO.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#7cb342]" />
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
