import {
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Smartphone,
  Layers,
  Cpu,
  Check,
  Palette,
} from 'lucide-react'
import { APPS_WEB_GALLERY } from '../data/phase3Services'
import LeadForm from '../components/LeadForm'

export default function AppsWebPage({
  lang,
  t,
  onNavigate,
  onSelectDetailItem,
  onAskAi,
}) {
  const customPillars = [
    {
      icon: Palette,
      title:
        lang === 'es'
          ? '100% personalizado a tu marca y proceso'
          : '100% custom to your brand and process',
      desc:
        lang === 'es'
          ? 'Cada aplicación o sitio web se diseña desde cero según las reglas reales de tu negocio, sin plantillas genéricas ni funciones que sobran.'
          : 'Every web app or site is designed around your exact business rules without rigid templates or unnecessary bloat.',
    },
    {
      icon: Smartphone,
      title: lang === 'es' ? 'Diseño moderno y 100% responsive' : 'Modern 100% responsive UX',
      desc:
        lang === 'es'
          ? 'Interfaces rápidas, intuitivas y limpias pensadas para operar sin fricción desde computador, tablet o celular.'
          : 'Fast, clean, intuitive interfaces built to work smoothly across desktop, tablet, and mobile devices.',
    },
    {
      icon: Layers,
      title:
        lang === 'es'
          ? 'Sincronización en tiempo real con tus canales'
          : 'Real-time sync with your channels',
      desc:
        lang === 'es'
          ? 'Conectamos tu plataforma web con tu CRM, WhatsApp, correos automáticos, pasarelas de pago y flujos automatizados a medida.'
          : 'We connect your web platform directly with your CRM, WhatsApp, email notifications, payments, and custom automated workflows.',
    },
    {
      icon: Cpu,
      title:
        lang === 'es'
          ? 'Escalable módulo a módulo'
          : 'Scalable module by module',
      desc:
        lang === 'es'
          ? 'Empieza con el módulo prioritario (tienda, portal o panel) y suma nuevas capacidades a medida que tu operación crece.'
          : 'Launch your highest-impact module first and expand seamlessly as your organization scales.',
    },
  ]

  const appOptions =
    lang === 'es'
      ? [
          'Mini-tienda online personalizada',
          'Blog / portal de noticias corporativo',
          'Portal de clientes y reservas en línea',
          'Panel administrativo / dashboard operativo',
          'Aplicación web a la medida de otro proceso',
        ]
      : [
          'Custom online mini-store',
          'Corporate blog & news portal',
          'Client & online booking portal',
          'Admin panel / operations dashboard',
          'Custom web app for another business workflow',
        ]

  function scrollToForm() {
    const el = document.getElementById('appsweb-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="Apps Web Hero"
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
              {t.nav.appsWeb}
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es'
                ? 'Desarrollo Web 100% Personalizado · A la Medida de tu Negocio'
                : '100% Custom Web Development · Tailored to Your Business'}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
              {lang === 'es'
                ? 'Cada aplicación o sitio web se construye 100% personalizado según tu necesidad.'
                : 'Every web app or site is built 100% custom around your exact business needs.'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {lang === 'es'
                ? 'Explora ejemplos reales del tipo de plataformas que diseñamos: desde mini-tiendas online y portales de noticias hasta portales privados de clientes y paneles administrativos operativos conectados en tiempo real a tus procesos.'
                : 'Explore real examples of the web platforms we design: from custom online mini-stores and news portals to private client booking portals and live operational admin dashboards.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
              >
                <span>
                  {lang === 'es' ? 'Cotizar mi proyecto web' : 'Quote my web project'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="appsweb-hero-ai-btn"
                onClick={() =>
                  onAskAi({
                    service: 'Desarrollo de Aplicaciones Web',
                    section: 'Galería Apps Web',
                    proactiveMessage:
                      lang === 'es'
                        ? 'Veo que estás explorando nuestra galería de Apps Web personalizadas. ¿Qué tipo de plataforma te gustaría construir: mini-tienda online, portal de clientes, blog corporativo o panel administrativo?'
                        : 'I see you are browsing our Custom Web Apps gallery. Which kind of platform would you like to build: online mini-store, client portal, corporate blog, or admin dashboard?',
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

      {/* Visual Gallery of 4 Independent Custom Project Examples */}
      <section
        id="appsweb-gallery"
        data-proactive-section="Galería Apps Web"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Galería de Ejemplos Personalizados' : 'Custom Project Gallery'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Ejemplos visuales de aplicaciones web que diseñamos a tu medida'
                  : 'Visual examples of custom web platforms we build for you'}
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {lang === 'es'
                ? 'Cada interfaz se adapta 100% a tu marca, flujos y objetivos'
                : 'Every interface is 100% tailored to your brand, workflows, and goals'}
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {APPS_WEB_GALLERY.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-lg dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
              >
                {/* Clean, well-proportioned independent mockup showcase frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-[#0b120f]">
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#1e3a2f]/92 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {item.badge[lang]}
                  </span>
                </div>

                {/* Card Copy & Brief Specifications */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.shortDesc[lang]}
                    </p>

                    <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {item.specs[lang].map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#7cb342]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`appsweb-case-${item.id}`}
                      type="button"
                      onClick={() => onSelectDetailItem(item)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`appsweb-ai-${item.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: item.title[lang],
                          section: 'Galería Apps Web',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa un proyecto tipo "${item.title.es}". Como lo desarrollamos 100% personalizado, cuéntame qué funcionalidades necesitas y te orientamos enseguida.`
                              : `I see you are interested in a "${item.title.en}" project. Since we build every platform 100% custom, tell me which features you need and we will scope it right away.`,
                        })
                      }
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t.services.askAi}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 4 Benefits of 100% Custom Development */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {customPillars.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#131e1a]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-3.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {p.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Project Quote Form */}
      <section
        id="appsweb-contact-form"
        data-proactive-section="Formulario Apps Web"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Desarrollo 100% Personalizado' : '100% Custom Development'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Cuéntanos qué aplicación o portal web quieres construir'
                : 'Tell us which custom web application or portal you want to build'}
            </h2>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={appOptions[0]}
                customServiceOptions={appOptions}
                serviceFieldLabel={lang === 'es' ? 'Tipo de Proyecto Web' : 'Web Project Type'}
                seccion="Apps Web"
                idPrefix="appsweb-lead"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
