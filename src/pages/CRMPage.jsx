import { useState, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  HelpCircle,
  Home,
  Layers,
  Play,
  Scale,
  Scissors,
  Send,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from 'lucide-react'
import LeadForm from '../components/LeadForm'
import FiumiCRMSimulator from '@crm/FiumiCRMSimulator'

const CRM_GALLERY_INDUSTRIES = [
  {
    id: 'clinica',
    demoIndustry: 'clinica',
    initialTab: 'reservas_clinica',
    icon: Stethoscope,
    badge: { es: 'Salud y Clínicas', en: 'Healthcare & Clinics' },
    title: { es: 'Clínicas Médicas', en: 'Medical Clinics' },
    example: { es: 'Demo: Clínica Dental Sonrisa', en: 'Demo: Dental Clinic Sonrisa' },
    desc: {
      es: 'Agenda citas médicas 24/7 por WhatsApp y voz IA, organiza consultorios por especialidad y deriva urgencias al instante.',
      en: 'Book appointments 24/7 over WhatsApp and AI voice, organize rooms by specialty, and route urgent cases instantly.',
    },
    highlights: {
      es: [
        'Tablero visual de 8 consultorios y especialidades',
        'Conversaciones omnicanal, etiquetas y derivación',
        'Llamadas IA con transcripción y recordatorios',
      ],
      en: [
        'Visual board for 8 rooms & specialties',
        'Omnichannel inbox, tags & human handoff',
        'AI calls with transcripts & reminders',
      ],
    },
  },
  {
    id: 'restaurante',
    demoIndustry: 'restaurante',
    initialTab: 'mesas',
    icon: UtensilsCrossed,
    badge: { es: 'Gastronomía y Reservas', en: 'Hospitality & Dining' },
    title: { es: 'Restaurantes', en: 'Restaurants' },
    example: { es: 'Demo: Restaurante La Brasa', en: 'Demo: La Brasa Restaurant' },
    desc: {
      es: 'Confirma mesas por horario y capacidad en horas pico sin perder llamadas, controla zonas y protege mesas de respaldo Walk-in.',
      en: 'Confirm tables by time slot and party size during peak hours, manage dining zones, and protect walk-in backup tables.',
    },
    highlights: {
      es: [
        'Mapa interactivo de mesas (Salón, Terraza y VIP)',
        'Regla inteligente de mesas de respaldo Walk-in',
        'Plantillas de confirmación y gestión de horarios',
      ],
      en: [
        'Interactive table map (Main, Terrace & VIP)',
        'Smart walk-in backup table protection',
        'Confirmation templates & schedule control',
      ],
    },
  },
  {
    id: 'abogados',
    demoIndustry: 'abogados',
    initialTab: 'abogados_consultas',
    icon: Scale,
    badge: { es: 'Servicios Legales', en: 'Legal Practice' },
    title: { es: 'Despachos de Abogados', en: 'Law Firms' },
    example: { es: 'Demo: Salazar & Asociados', en: 'Demo: Salazar & Associates' },
    desc: {
      es: 'Filtra consultas legales 24/7 por área jurídica y organiza la agenda presencial o por videollamada de cada abogado titular.',
      en: 'Qualify legal inquiries 24/7 by practice area and organize in-person or video consultations for each partner.',
    },
    highlights: {
      es: [
        'Clasificación: Laboral, Familiar, Penal, Civil y Mercantil',
        'Agenda individual por abogado y modalidad de cita',
        'Seguimiento de prospectos y notas internas',
      ],
      en: [
        'Filtering: Labor, Family, Criminal, Civil & Corporate',
        'Individual attorney calendar & appointment modality',
        'Lead tracking and internal team notes',
      ],
    },
  },
  {
    id: 'barberia',
    demoIndustry: 'barberia',
    initialTab: 'barberos_turnos',
    icon: Scissors,
    badge: { es: 'Estética y Barbería', en: 'Barbers & Salons' },
    title: { es: 'Barberías y Estética', en: 'Barbershops & Salons' },
    example: { es: 'Demo: Barbería Estilo Urbano', en: 'Demo: Estilo Urbano Studio' },
    desc: {
      es: 'Llena cada silla asignando turnos por barbero o estilista automáticamente mientras tu equipo atiende sin soltar las herramientas.',
      en: 'Keep every chair booked by assigning turns per barber or stylist automatically while your team focuses on clients.',
    },
    highlights: {
      es: [
        'Control en vivo por silla y disponibilidad por profesional',
        'Recordatorios automáticos anti-inasistencias',
        'Preguntas frecuentes del asistente con fotos y servicios',
      ],
      en: [
        'Live chair status & stylist availability',
        'Automated no-show reminder flows',
        'AI assistant FAQs with service photos',
      ],
    },
  },
  {
    id: 'inmobiliaria',
    demoIndustry: 'inmobiliaria',
    initialTab: 'propiedades_visitas',
    icon: Home,
    badge: { es: 'Bienes Raíces', en: 'Real Estate' },
    title: { es: 'Inmobiliarias', en: 'Real Estate' },
    example: { es: 'Demo: Inmobiliaria Horizonte', en: 'Demo: Horizonte Realty' },
    desc: {
      es: 'Responde interesados en segundos, controla propiedades y edificios, asigna asesores y agenda visitas calificadas.',
      en: 'Reply to buyer leads in seconds, track buildings and units, assign advisors, and schedule qualified property tours.',
    },
    highlights: {
      es: [
        'Tablero de edificios, unidades, interesados y visitas',
        'Envío automático de fichas PDF y catálogos',
        'Asignación directa de asesores y horarios',
      ],
      en: [
        'Buildings, units, leads & scheduled tours board',
        'Automated PDF brochure & floorplan sharing',
        'Direct advisor assignment and scheduling',
      ],
    },
  },
  {
    id: 'empresarial',
    demoIndustry: 'inmobiliaria',
    initialTab: 'inicio',
    icon: Briefcase,
    badge: { es: '100% A la Medida', en: '100% Tailored' },
    title: {
      es: 'Soluciones Empresariales / CRM Personalizado',
      en: 'Enterprise Solutions / Custom CRM',
    },
    example: {
      es: 'Demo: Operación Corporativa Omnicanal',
      en: 'Demo: Omnichannel Corporate Operations',
    },
    desc: {
      es: 'Adaptamos los módulos, tableros, flujos y canales exactamente a los procesos de tu empresa. Contrata solo lo que realmente usas.',
      en: 'We tailor modules, operational boards, workflows, and channels to your exact business processes. Hire only what you actually need.',
    },
    highlights: {
      es: [
        'Métricas en vivo, llamadas IA y bandeja omnicanal',
        'Módulos activables a medida (WhatsApp, Voz, Web, Redes)',
        'Integración con tus procesos, equipo y catálogos',
      ],
      en: [
        'Live KPIs, AI voice calls & omnichannel inbox',
        'Pick-and-choose channels (WhatsApp, Voice, Web, Social)',
        'Built around your team, roles, and workflows',
      ],
    },
  },
]

export default function CRMPage({
  lang,
  t,
  onNavigate,
  onOpenContact,
  onAskAi,
}) {
  const [activeSimulator, setActiveSimulator] = useState(null)
  const [selectedRequestIndustry, setSelectedRequestIndustry] = useState('')
  const simulatorTopRef = useRef(null)
  const formSectionRef = useRef(null)

  const handleLaunchDemo = (item) => {
    setActiveSimulator({
      id: item.id,
      demoIndustry: item.demoIndustry,
      initialTab: item.initialTab,
      title: item.title[lang],
    })
    setTimeout(() => {
      simulatorTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  const handleRequestIndustry = (industryName) => {
    const label =
      lang === 'es'
        ? `CRM Personalizado — ${industryName}`
        : `Custom CRM — ${industryName}`
    setSelectedRequestIndustry(label)
    if (onOpenContact) {
      onOpenContact(label)
    } else {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleExplainModule = ({
    moduleTitle,
    industryLabel,
    businessName,
    explanation,
  }) => {
    onAskAi({
      service: `CRM Personalizado · ${industryLabel}`,
      section: `Simulador CRM · ${moduleTitle}`,
      proactiveMessage: explanation,
      openWidget: true,
    })
  }

  return (
    <div>
      {/* Compact Hero Header */}
      <section
        data-proactive-section="CRM Personalizado"
        className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-12 sm:pb-14 dark:border-slate-800/80 dark:bg-[#0b110f]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[320px] bg-[radial-gradient(ellipse_at_top_right,rgba(124,179,66,0.12),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(153,192,71,0.12),transparent_62%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-6">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-[#1e3a2f] dark:text-slate-400 dark:hover:text-[#99c047]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'es' ? 'Volver a Inicio' : 'Back to Home'}</span>
          </button>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7cb342]/35 bg-[#7cb342]/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#2d351f] dark:border-[#99c047]/35 dark:bg-[#99c047]/10 dark:text-[#b7df68]">
                <Layers className="h-3.5 w-3.5 text-[#7cb342]" />
                <span>
                  {lang === 'es'
                    ? 'Simulador Interactivo · Demostración 100% Personalizable'
                    : 'Interactive Simulator · 100% Customizable Demo'}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] dark:text-white">
                {lang === 'es'
                  ? 'Prueba nuestro CRM interactivo por industria y elige solo los canales que necesitas'
                  : 'Test our interactive CRM by industry and choose only the channels you need'}
              </h1>

              <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {lang === 'es'
                  ? 'Explora en vivo cómo opera un CRM personalizado de Fiumi Connect: tableros por rubro, bandeja omnicanal, plantillas de WhatsApp, llamadas con IA, horarios, equipo y configuración de tu asistente. Cada implementación se adapta a tu operación y puedes contratar únicamente los módulos o canales que tu empresa necesite.'
                  : 'Explore live how a custom Fiumi Connect CRM works: industry boards, omnichannel inbox, WhatsApp templates, AI voice calls, schedules, team management, and AI assistant training. Every workspace is tailored to your workflow so you only hire the channels you actually need.'}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-5 dark:border-slate-800 dark:bg-[#131e1a]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#558b2f] dark:text-[#99c047]">
                  <HelpCircle className="h-4 w-4" />
                  <span>
                    {lang === 'es'
                      ? 'Guía en vivo con Asistente IA'
                      : 'Live AI Assistant Guidance'}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'es'
                    ? 'Dentro del simulador encontrarás un ícono (?) junto a cada módulo. Púlsalo en cualquier momento para que nuestro Asistente IA te explique exactamente qué hace esa pantalla.'
                    : 'Inside the simulator you will find a (?) icon next to every module. Click it anytime so our floating AI Assistant explains what that screen does.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onAskAi({
                        service: 'CRM Personalizado',
                        section: 'Galería CRM',
                        proactiveMessage:
                          lang === 'es'
                            ? 'Hola, estás en la galería interactiva de CRM de Fiumi Connect. Puedes pulsar "Probar" en cualquier rubro para navegar el panel real en modo demostración, y usar los íconos (?) en cada módulo para que te explique cómo funciona.'
                            : 'Hi! You are in the Fiumi Connect interactive CRM gallery. Click "Try demo" on any industry to explore the live workspace, and click (?) on any module for an instant AI walkthrough.',
                        openWidget: true,
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#7cb342]" />
                    <span>{t.services.askAi}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleRequestIndustry(
                        lang === 'es' ? 'CRM a la Medida' : 'Custom CRM'
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f]"
                  >
                    <span>{lang === 'es' ? 'Solicitar asesoría' : 'Request info'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Simulator Viewport (Opens directly when clicking "Probar") */}
      <div ref={simulatorTopRef} className="scroll-mt-20">
        {activeSimulator && (
          <section
            id="crm-live-simulator-section"
            data-proactive-section={`Simulador CRM · ${activeSimulator.title}`}
            className="border-b border-slate-200/80 bg-slate-100/80 py-8 sm:py-10 dark:border-slate-800/80 dark:bg-[#0e1613]"
          >
            <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7cb342]/35 bg-white px-4 py-3 shadow-xs dark:border-[#99c047]/30 dark:bg-[#131e1a]">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1e3a2f] px-2.5 py-1 font-bold text-[#99c047]">
                    <Play className="h-3 w-3" />
                    {lang === 'es' ? 'MODO DEMOSTRACIÓN ACTIVO' : 'LIVE DEMO ACTIVE'}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {activeSimulator.title}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    ·{' '}
                    {lang === 'es'
                      ? '100% personalizable · Contrata solo los canales que necesites · Pulsa (?) en cualquier módulo para ayuda IA'
                      : '100% customizable · Hire only the channels you need · Click (?) on any module for AI guidance'}
                  </span>
                </div>

                <button
                  type="button"
                  id="crm-close-simulator-top"
                  onClick={() => setActiveSimulator(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'es' ? 'Ver galería de rubros' : 'View industry gallery'}
                  </span>
                </button>
              </div>

              <FiumiCRMSimulator
                key={`${activeSimulator.id}-${activeSimulator.initialTab}`}
                initialIndustry={activeSimulator.demoIndustry}
                initialTab={activeSimulator.initialTab}
                lang={lang}
                onBackToGallery={() => setActiveSimulator(null)}
                onRequestQuote={handleRequestIndustry}
                onIndustryChange={(nextLabel) =>
                  setActiveSimulator((prev) =>
                    prev ? { ...prev, title: nextLabel } : prev
                  )
                }
                onExplainModule={handleExplainModule}
              />
            </div>
          </section>
        )}
      </div>

      {/* Industry Cards Gallery ("Probar" + "Solicitar") */}
      <section
        id="crm-industry-gallery"
        data-proactive-section="Galería de Simuladores CRM por Rubro"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-14 sm:py-16 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es'
                  ? 'Demos Interactivas por Rubro'
                  : 'Interactive Demos by Industry'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Elige un rubro y prueba el panel completo en segundos'
                  : 'Pick an industry and explore the full dashboard in seconds'}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Sin registros, sin consumo ni pasos previos. Cada demostración es 100% personalizable y puedes activar solo los canales que tu negocio requiera.'
                  : 'No signup, no credits, no onboarding walls. Every demo is 100% customizable and you only activate the channels your business requires.'}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CRM_GALLERY_INDUSTRIES.map((item) => {
              const Icon = item.icon
              const isSelected = activeSimulator?.id === item.id
              return (
                <article
                  key={item.id}
                  id={`crm-card-${item.id}`}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:bg-[#131e1a] ${
                    isSelected
                      ? 'border-[#7cb342] ring-2 ring-[#7cb342]/25 dark:border-[#99c047]'
                      : 'border-slate-200/90 hover:border-[#7cb342]/70 dark:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e3a2f]/8 text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#558b2f] dark:text-[#99c047]">
                      {item.example[lang]}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.desc[lang]}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {item.highlights[lang].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7cb342]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      type="button"
                      id={`crm-try-${item.id}`}
                      onClick={() => handleLaunchDemo(item)}
                      className="flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1e3a2f] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>{lang === 'es' ? 'Probar' : 'Try demo'}</span>
                    </button>
                    <button
                      type="button"
                      id={`crm-request-${item.id}`}
                      onClick={() => handleRequestIndustry(item.title[lang])}
                      className="flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#99c047]"
                    >
                      <Send className="h-3.5 w-3.5 text-[#7cb342]" />
                      <span>{lang === 'es' ? 'Solicitar' : 'Request'}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Modular Channels Callout */}
          <div className="mt-8 rounded-2xl border border-[#7cb342]/30 bg-white p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 dark:border-[#99c047]/30 dark:bg-[#131e1a]">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7cb342]/15 text-[#558b2f] dark:text-[#99c047]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === 'es'
                    ? 'Demostración personalizable: contrata solo los canales que realmente necesitas'
                    : 'Customizable demo: hire only the channels your business truly needs'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'es'
                    ? '¿Solo necesitas WhatsApp Multiagente y Agenda? ¿O quieres sumar Llamadas con IA, Plantillas y Chat Web? Diseñamos el panel con tu marca, tu equipo y los módulos exactos de tu operación.'
                    : 'Only need Multi-Agent WhatsApp and Scheduling? Or want to add AI Calls, Templates, and Web Chat? We build the workspace with your brand, your team, and the exact modules you operate.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleRequestIndustry(
                  lang === 'es'
                    ? 'Configuración Modular de Canales'
                    : 'Modular Channels Setup'
                )
              }
              className="shrink-0 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1e3a2f] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f]"
            >
              <span>{lang === 'es' ? 'Cotizar a la medida' : 'Request custom quote'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom CRM Custom Request Form */}
      <section
        ref={formSectionRef}
        id="crm-contacto"
        data-proactive-section="Contacto CRM Personalizado"
        className="bg-white py-16 sm:py-20 dark:bg-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Implementación a Medida' : 'Tailored Implementation'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'es'
                  ? 'Cuéntanos tu rubro y diseñamos tu CRM personalizado'
                  : 'Tell us your industry and we will design your custom CRM'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'es'
                  ? 'Nuestro equipo configura los tableros, flujos de atención, canales oficiales y reglas de tu asistente inteligente para que empieces a operar sin fricción.'
                  : 'Our team configures your operational boards, service flows, official channels, and AI assistant rules so your team starts operating seamlessly.'}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131e1a]">
                <LeadForm
                  lang={lang}
                  t={t}
                  seccion="CRM Personalizado"
                  idPrefix="crm-lead"
                  initialService={
                    selectedRequestIndustry ||
                    (lang === 'es'
                      ? 'CRMs Personalizados & Automatizaciones de Procesos'
                      : 'Custom CRMs & Process Automation')
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
