import { ChevronRight, CheckCircle2, Sparkles, ArrowRight, Layers } from 'lucide-react'
import { PLACEHOLDER_ROUTES } from '../utils/router'
import { SERVICES } from '../data/services'

export default function ComingSoonPage({
  routePath,
  lang,
  t,
  onNavigate,
  onOpenContact,
  onAskAi,
}) {
  const meta = PLACEHOLDER_ROUTES[routePath] || PLACEHOLDER_ROUTES['/chat-multiagente']
  const service = SERVICES.find((s) => s.id === meta.serviceId)

  const appsWebCapabilities = {
    es: [
      {
        title: 'Portales de autogestión B2B y clientes',
        desc: 'Plataformas web corporativas para consulta de pedidos, tickets, certificados, cartera y documentos en línea.',
      },
      {
        title: 'Tableros operativos y analítica en vivo',
        desc: 'Visualización en tiempo real de KPIs comerciales, campañas de contacto, SLA y desempeño de equipos.',
      },
      {
        title: 'Integraciones con APIs, Webhooks y WhatsApp',
        desc: 'Conectamos tu aplicación web con ERPs, pasarelas de pago, n8n, bases de datos y flujos conversacionales.',
      },
      {
        title: 'Arquitectura rápida, segura y responsive',
        desc: 'Interfaces modernas optimizadas en React/Vite con soporte móvil, control de roles y escalabilidad cloud.',
      },
    ],
    en: [
      {
        title: 'B2B & customer self-service portals',
        desc: 'Enterprise web portals for live order status, tickets, statements, billing, and document access.',
      },
      {
        title: 'Live operational & KPI dashboards',
        desc: 'Real-time visibility into sales pipelines, contact campaigns, SLA performance, and team productivity.',
      },
      {
        title: 'API, Webhook & WhatsApp integrations',
        desc: 'Seamless connectivity between your web application, ERPs, payment gateways, n8n, and AI workflows.',
      },
      {
        title: 'Fast, secure, responsive architecture',
        desc: 'Modern React/Vite web interfaces engineered for mobile responsiveness, role-based access, and cloud scale.',
      },
    ],
  }

  const capabilitiesToRender =
    routePath === '/apps-web'
      ? appsWebCapabilities[lang]
      : service
        ? service.capabilities[lang]
        : []

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      <section
        data-proactive-section={meta.title[lang]}
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-14 sm:py-18 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-5xl px-4 lg:px-6">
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
              {meta.title[lang]}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[#7cb342]/30 bg-[#7cb342]/10 px-3 py-1 text-xs font-semibold text-[#1e3a2f] dark:text-[#99c047]">
            <Layers className="h-3.5 w-3.5" />
            <span>{meta.phase[lang]}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {meta.title[lang]}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {meta.subtitle[lang]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact(meta.title[lang])}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
            >
              <span>{t.nav.requestDemo}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onAskAi({
                  service: meta.title[lang],
                  section: meta.title[lang],
                  proactiveMessage:
                    lang === 'es'
                      ? `Veo que te interesa ${meta.title.es}. Aunque estamos ampliando esta sección detallada, ya tenemos el servicio 100% operativo. ¿Te gustaría conocer alcance, integraciones o cotización ahora?`
                      : `I see you are interested in ${meta.title.en}. This solution is fully available today—would you like to review scope, integrations, or pricing right now?`,
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
            >
              <Sparkles className="h-4 w-4 text-[#7cb342]" />
              <span>{t.services.askAi}</span>
            </button>
          </div>

          {capabilitiesToRender.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {capabilitiesToRender.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#131e1a]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7cb342]" />
                    <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {cap.title}
                    </h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
