import { useState } from 'react'
import {
  ChevronRight,
  Layers,
  Eye,
  SearchCheck,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Smartphone,
  Webhook,
  Cpu,
  CheckCircle2,
  Database,
} from 'lucide-react'
import { APPS_WEB_CASES } from '../data/phase3Services'
import LeadForm from '../components/LeadForm'

const ICON_MAP = {
  layers: Layers,
  eye: Eye,
  'search-check': SearchCheck,
  'shield-check': ShieldCheck,
}

const MODULE_EXAMPLES = [
  {
    id: 'mod-portal',
    label: { es: 'Portal de Clientes B2B', en: 'B2B Client Portal' },
    headline: {
      es: 'Autogestión de pedidos, cartera y tickets con acceso autenticado',
      en: 'Self-service orders, billing, and tickets with secure login',
    },
    stack: {
      es: ['React + Vite', 'API REST', 'Postgres', 'Alertas WhatsApp'],
      en: ['React + Vite', 'REST API', 'Postgres', 'WhatsApp Alerts'],
    },
    features: {
      es: [
        'Inicio de sesión seguro por empresa o usuario final',
        'Descarga instantánea de facturas, certificados y soportes PDF',
        'Seguimiento en vivo de solicitudes y notificaciones vía n8n',
      ],
      en: [
        'Secure company and end-user authentication',
        'Instant downloads of invoices, certificates, and PDF reports',
        'Live ticket tracking with automated n8n status alerts',
      ],
    },
  },
  {
    id: 'mod-admin',
    label: { es: 'Panel Administrativo Interno', en: 'Internal Admin Panel' },
    headline: {
      es: 'Reemplaza hojas de Excel por una operación auditable y multiusuario',
      en: 'Replace fragile spreadsheets with an auditable multi-user web app',
    },
    stack: {
      es: ['Roles & Permisos', 'Dashboards KPI', 'Exportación Excel', 'Auditoría'],
      en: ['Roles & RBAC', 'KPI Dashboards', 'Excel Export', 'Audit Logs'],
    },
    features: {
      es: [
        'Control de inventarios, aprobaciones, cartera o agendas internas',
        'Permisos por rol (Administrador, Supervisor, Operador)',
        'Tableros gerenciales conectados en tiempo real a tu base de datos',
      ],
      en: [
        'Manage inventory, approvals, billing, or internal schedules',
        'Role-based access controls (Admin, Supervisor, Operator)',
        'Executive KPI dashboards synced live with your database',
      ],
    },
  },
  {
    id: 'mod-forms',
    label: { es: 'Cotizador & Formulario Inteligente', en: 'Smart Quoter & Form' },
    headline: {
      es: 'Captura leads calificados con cálculo dinámico y disparo automático al CRM',
      en: 'Capture qualified leads with live pricing logic and instant CRM sync',
    },
    stack: {
      es: ['Lógica Condicional', 'Webhooks n8n', 'PDF Automático', 'Sync CRM'],
      en: ['Conditional Logic', 'n8n Webhooks', 'Auto PDF', 'CRM Sync'],
    },
    features: {
      es: [
        'Flujos multipaso con preguntas dinámicas según respuesta del cliente',
        'Cálculo automático de tarifas y envío inmediato de cotización',
        'Integración directa con tu CRM, WhatsApp API y correo corporativo',
      ],
      en: [
        'Multi-step conditional flows adapting dynamically to visitor answers',
        'Live tariff calculation with automated summary delivery',
        'Direct sync with your CRM, WhatsApp API, and corporate email',
      ],
    },
  },
]

export default function AppsWebPage({
  lang,
  t,
  onNavigate,
  onSelectDetailItem,
  onAskAi,
}) {
  const [activeModuleId, setActiveModuleId] = useState('mod-portal')
  const activeModule =
    MODULE_EXAMPLES.find((m) => m.id === activeModuleId) || MODULE_EXAMPLES[0]

  const webBenefits = [
    {
      icon: Smartphone,
      title: lang === 'es' ? 'Diseño 100% Responsive' : '100% Responsive Design',
      desc:
        lang === 'es'
          ? 'Experiencia rápida y limpia en computador, tablet y celular sin deformaciones ni sobrecarga visual.'
          : 'Fast, crisp experience across desktop, tablet, and mobile with zero clutter.',
    },
    {
      icon: Webhook,
      title:
        lang === 'es'
          ? 'Integración nativa con APIs, n8n y CRMs'
          : 'Native API, n8n & CRM Integrations',
      desc:
        lang === 'es'
          ? 'Conectamos tu app web a bases de datos Postgres/SQL, Chatwoot, WhatsApp API, ERPs y flujos de IA.'
          : 'Connect your web app straight to Postgres/SQL, Chatwoot, WhatsApp API, ERPs, and AI flows.',
    },
    {
      icon: Cpu,
      title:
        lang === 'es'
          ? 'Escalabilidad sin plantillas rígidas'
          : 'Scalability Without Rigid Templates',
      desc:
        lang === 'es'
          ? 'Código limpio hecho a la medida de tus procesos para agregar nuevos módulos cuando tu negocio crezca.'
          : 'Clean bespoke code engineered around your business so new modules plug in effortlessly.',
    },
  ]

  const appOptions =
    lang === 'es'
      ? [
          'Portal de clientes y autogestión',
          'Panel administrativo interno / reemplazo de Excel',
          'Formulario inteligente o cotizador web conectado a CRM',
          'Herramienta operativa a medida con APIs y n8n',
        ]
      : [
          'Customer self-service portal',
          'Internal admin dashboard / spreadsheet replacement',
          'Smart form or live web quoter synced to CRM',
          'Custom operational tool with APIs & n8n',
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

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Desarrollo de Aplicaciones Web a la Medida · React · APIs · n8n'
                  : 'Custom Web Application Development · React · APIs · n8n'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
                {lang === 'es'
                  ? 'Aplicaciones web a la medida conectadas a tus datos y automatizaciones.'
                  : 'Custom web applications built around your databases and automations.'}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Diseñamos y construimos portales de clientes, paneles administrativos internos, formularios inteligentes y herramientas operativas escalables sin depender de plantillas rígidas ni software cerrado.'
                  : 'We design and engineer customer portals, internal admin dashboards, smart conditional forms, and connected operational web tools without rigid templates or vendor lock-in.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Cotizar mi aplicación web' : 'Quote my web application'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="appsweb-hero-ai-btn"
                  onClick={() =>
                    onAskAi({
                      service: 'Desarrollo de Aplicaciones Web',
                      section: 'Subpágina Apps Web',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que estás explorando nuestro servicio de Apps Web a la medida. ¿Buscas un portal de clientes, un panel administrativo interno o una herramienta conectada a tu CRM/n8n?'
                          : 'I see you are exploring our Custom Web Apps service. Are you planning a customer portal, an internal admin dashboard, or a tool connected to your CRM/n8n?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Module Blueprint */}
            <div className="lg:col-span-5">
              <div
                id="appsweb-module-explorer"
                className="rounded-2xl border border-slate-200 bg-[#1e3a2f] p-5 text-white shadow-xl sm:p-6 dark:border-slate-800 dark:bg-[#111e19]"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#99c047]">
                  <Database className="h-4 w-4" />
                  <span>
                    {lang === 'es' ? 'Módulos de Ejemplo' : 'Interactive Module Blueprints'}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {MODULE_EXAMPLES.map((mod) => {
                    const active = mod.id === activeModuleId
                    return (
                      <button
                        key={mod.id}
                        id={`appsweb-tab-${mod.id}`}
                        type="button"
                        onClick={() => setActiveModuleId(mod.id)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#7cb342] text-[#0b110f]'
                            : 'bg-white/10 text-slate-200 hover:bg-white/15'
                        }`}
                      >
                        {mod.label[lang]}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-white/12 bg-white/6 p-4">
                  <h2 className="font-display text-base font-bold text-white">
                    {activeModule.headline[lang]}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {activeModule.features[lang].map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#99c047]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {activeModule.stack[lang].map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/12 px-2 py-0.5 text-[10.5px] font-semibold text-[#99c047]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Core Engineering Benefits Strip */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {webBenefits.map((b) => {
              const Icon = b.icon
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#131e1a]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {b.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {b.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4 Main Use-Case Clickable Cards */}
      <section
        data-proactive-section="Casos Apps Web"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Soluciones Web Corporativas' : 'Enterprise Web Solutions'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es'
                ? 'Casos principales de aplicaciones web a la medida'
                : 'Core custom web application use cases'}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {APPS_WEB_CASES.map((item) => {
              const Icon = ICON_MAP[item.icon] || Layers
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {item.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      id={`appsweb-case-${item.id}`}
                      type="button"
                      onClick={() => onSelectDetailItem(item)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <span>{t.services.viewMore}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`appsweb-ai-${item.id}`}
                      type="button"
                      onClick={() =>
                        onAskAi({
                          service: `Apps Web — ${item.title[lang]}`,
                          section: 'Casos Apps Web',
                          proactiveMessage:
                            lang === 'es'
                              ? `Veo que te interesa desarrollar "${item.title.es}". ¿Con qué sistemas o bases de datos debería integrarse para estimar arquitectura y tiempo de entrega?`
                              : `I see you are interested in building "${item.title.en}". Which systems or databases should it integrate with so we can scope architecture and timeline?`,
                        })
                      }
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t.services.askAi}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Apps Web Project Quote Form */}
      <section
        id="appsweb-contact-form"
        data-proactive-section="Formulario Apps Web"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Cotiza tu proyecto web' : 'Quote your web project'}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'es'
                ? 'Conversemos sobre la aplicación web que necesita tu equipo'
                : 'Let’s scope the custom web application your team needs'}
            </h2>
            <div className="mt-6">
              <LeadForm
                lang={lang}
                t={t}
                initialService={appOptions[0]}
                customServiceOptions={appOptions}
                serviceFieldLabel={lang === 'es' ? 'Tipo de Aplicación Web' : 'Web App Type'}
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
