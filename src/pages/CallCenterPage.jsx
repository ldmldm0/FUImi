import { useState } from 'react'
import {
  ChevronRight,
  BarChart3,
  ShieldCheck,
  Mic,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react'
import { CALL_CENTER_SERVICES } from '../data/callCenterServices'
import { CONTACT_INFO } from '../data/translations'
import CallCenterSection from '../components/CallCenterSection'
import LeadForm from '../components/LeadForm'

export default function CallCenterPage({
  lang,
  t,
  onNavigate,
  onSelectCallCenterService,
  onAskAi,
  preselectedService = '',
}) {
  const [selectedFormService, setSelectedFormService] = useState(preselectedService)

  const effectiveService = preselectedService || selectedFormService
  const callCenterOptions = CALL_CENTER_SERVICES.map((s) => s.title[lang])

  const valueAdded = [
    {
      icon: BarChart3,
      title:
        lang === 'es'
          ? 'Indicadores de gestión a la medida de cada campaña'
          : 'Campaign-tailored operational KPIs',
      desc:
        lang === 'es'
          ? 'Los servicios de Contact Center han evolucionado: no es lo mismo hacer telemercadeo que actualización de bases de datos, agendamiento médico o encuestas. En Fiumi entendemos primero tu objetivo y lo traducimos en indicadores medibles.'
          : 'Contact Center operations require tailored KPIs—telemarketing, database updates, medical scheduling, and surveys each demand different metrics. We translate your business objective into clear operational indicators.',
    },
    {
      icon: ShieldCheck,
      title:
        lang === 'es'
          ? 'Herramientas de gestión y supervisión continua'
          : 'Live supervision & operational monitoring',
      desc:
        lang === 'es'
          ? 'Contamos con herramientas especializadas de gestión y supervisión para monitorear la operatividad en tiempo real, controlar niveles de servicio (SLA) y asegurar disciplina en cada llamada.'
          : 'We use dedicated management and supervision platforms to monitor operations in real time, protect SLA targets, and ensure script discipline on every call.',
    },
    {
      icon: Mic,
      title:
        lang === 'es'
          ? 'Grabación del 100% de las llamadas'
          : '100% call recording & quality assurance',
      desc:
        lang === 'es'
          ? 'Todas las llamadas entrantes y salientes quedan grabadas al 100%, brindando respaldo auditable, control de calidad continuo y compatibilidad con nuestra auditoría de llamadas con IA.'
          : '100% of inbound and outbound calls are recorded for full auditability, continuous quality assurance, and seamless compatibility with our AI Call Quality Auditing.',
    },
  ]

  function scrollToCallCenterForm(serviceName) {
    if (serviceName) setSelectedFormService(serviceName)
    const el = document.getElementById('callcenter-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Hero Banner */}
      <section
        data-proactive-section="Call Center Hero"
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-12 sm:py-16 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          {/* Breadcrumb */}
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
              {t.nav.callCenter}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Contact Center B2B & B2C · Inbound y Outbound'
                  : 'Enterprise Contact Center · Inbound & Outbound'}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
                {lang === 'es'
                  ? 'Somos más que una empresa de Call Center: hacemos contacto efectivo con tus clientes.'
                  : 'More than a Call Center: effective, measurable voice contact with your customers.'}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'En Fiumi Connect te apoyamos con servicios de Contact Center diseñados para cada objetivo de comunicación: servicio al cliente, citas médicas, actualización de bases B2B, encuestas, calificación de leads, eventos, citas comerciales y telemercadeo.'
                  : 'Fiumi Connect supports your organization with specialized Contact Center operations across customer service, medical scheduling, B2B database enrichment, surveys, lead qualification, events, commercial appointments, and telesales.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToCallCenterForm('')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1e3a2f] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                >
                  <span>
                    {lang === 'es' ? 'Cotizar campaña de Call Center' : 'Quote a Call Center campaign'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskAi({
                      service: 'Call Center Inbound & Outbound',
                      section: 'Subpágina Call Center',
                      proactiveMessage:
                        lang === 'es'
                          ? 'Veo que estás explorando nuestros 8 servicios de Call Center. ¿Buscas atención Inbound (como servicio al cliente o citas médicas) o campañas Outbound (calificación de leads, encuestas o ventas)?'
                          : 'I see you are exploring our 8 Call Center services. Are you looking for Inbound support (customer service or medical scheduling) or Outbound campaigns (lead qualification, surveys, or sales)?',
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                >
                  <Sparkles className="h-4 w-4 text-[#7cb342]" />
                  <span>{t.services.askAi}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#1e3a2f] shadow-xl dark:border-slate-800 dark:bg-[#121f1a]">
                <img
                  src="./images/media/callcenter-hero.jpg"
                  alt="Operación de Call Center Fiumi Connect"
                  className="h-60 w-full object-cover"
                />
                <div className="grid grid-cols-3 divide-x divide-white/10 px-4 py-4 text-center text-white">
                  <div>
                    <div className="font-display text-lg font-extrabold text-[#99c047]">100%</div>
                    <div className="text-[11px] text-slate-200">
                      {lang === 'es' ? 'Llamadas grabadas' : 'Calls recorded'}
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold text-[#99c047]">8</div>
                    <div className="text-[11px] text-slate-200">
                      {lang === 'es' ? 'Líneas BPO' : 'BPO lines'}
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold text-[#99c047]">KPIs</div>
                    <div className="text-[11px] text-slate-200">
                      {lang === 'es' ? 'Por campaña' : 'Per campaign'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 8 Clickable Call Center Cards */}
      <div data-proactive-section="Servicios de Call Center">
        <CallCenterSection
          lang={lang}
          t={t}
          onSelectCallCenterService={onSelectCallCenterService}
          isSubpage
        />
      </div>

      {/* Valores Agregados Block */}
      <section
        data-proactive-section="Valores agregados Call Center"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {lang === 'es' ? 'Diferencial Operativo' : 'Operational Advantage'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'es' ? 'Valores agregados' : 'Value-Added Capabilities'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {lang === 'es'
                ? 'Cada operación de Contact Center en Fiumi Connect combina indicadores claros, supervisión activa y respaldo completo en audio.'
                : 'Every Contact Center operation at Fiumi Connect unites tailored KPIs, active supervision, and complete audio traceability.'}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {valueAdded.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-[#131e1a]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f] text-[#99c047] dark:bg-[#7cb342]/18">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call Center Contact Form with Service Type Selector */}
      <section
        id="callcenter-contact-form"
        data-proactive-section="Formulario Call Center"
        className="scroll-mt-20 border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Consúltanos ahora' : 'Consult our specialists'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Diseñemos tu campaña de Call Center'
                  : 'Let’s design your Call Center campaign'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {lang === 'es'
                  ? 'Selecciona el tipo de servicio que necesitas y compártenos tu volumen estimado o meta de campaña. Un especialista en BPO se pondrá en contacto contigo.'
                  : 'Select your target Call Center line and share your estimated volume or campaign objective. A BPO specialist will follow up promptly.'}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7cb342]" />
                  <span>
                    {lang === 'es'
                      ? 'Esquemas flexibles: agente dedicado, bolsa de horas o campaña'
                      : 'Flexible models: dedicated agent, shared hours, or campaign'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7cb342]" />
                  <span>
                    {lang === 'es'
                      ? 'Integración opcional con WhatsApp Multiagente, SMS y CRM'
                      : 'Optional integration with Multi-Agent WhatsApp, SMS, and CRM'}
                  </span>
                </li>
              </ul>

              <div className="mt-7 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2 font-semibold text-slate-800 hover:text-[#1e3a2f] dark:text-slate-200 dark:hover:text-[#99c047]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#7cb342]" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-2 font-semibold text-slate-800 hover:text-[#1e3a2f] dark:text-slate-200 dark:hover:text-[#99c047]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#7cb342]" />
                  {CONTACT_INFO.email}
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#7cb342]" />
                  {CONTACT_INFO.location}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#121c18]">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'es'
                    ? 'Solicitar cotización · Call Center'
                    : 'Request a Quote · Call Center'}
                </h3>
                <div className="mt-5">
                  <LeadForm
                    lang={lang}
                    t={t}
                    initialService={effectiveService}
                    customServiceOptions={callCenterOptions}
                    serviceFieldLabel={lang === 'es' ? 'Tipo de Servicio' : 'Service Type'}
                    seccion="Call Center"
                    idPrefix="callcenter-lead"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
