/**
 * Datos estructurados de la FASE 3 (final) de Fiumi Connect:
 * - Llamadas con IA & Auditoría de Calidad (6 beneficios + Inbound/Outbound + Simulador QA)
 * - CRM Personalizado (4 pilares + Kanban + Bandeja Omnicanal Chatwoot/n8n + Plantillas WhatsApp Meta)
 * - Apps Web a la Medida (4 casos principales + Módulos visuales)
 */

export const VOICE_AI_BENEFITS = [
  {
    id: 'ahorro-tiempo',
    icon: 'clock',
    title: { es: 'Ahorro de tiempo', en: 'Time Savings' },
    desc: {
      es: 'Elimina la necesidad de que tus colaboradores manejen llamadas repetitivas o de bajo valor. La IA gestiona tareas simples para que tu equipo se enfoque en casos complejos.',
      en: 'Eliminates repetitive, low-value calls from your team’s workload so human specialists focus on high-impact conversations.',
    },
  },
  {
    id: 'disponibilidad-24-7',
    icon: 'globe',
    title: { es: 'Disponibilidad 24/7', en: '24/7 Availability' },
    desc: {
      es: 'La IA está disponible las 24 horas del día, los 7 días de la semana. Puedes hacer y recibir llamadas en cualquier momento sin turnos nocturnos.',
      en: 'Voice AI operates 24 hours a day, 7 days a week—making and answering calls anytime without coverage gaps.',
    },
  },
  {
    id: 'reduccion-costos',
    icon: 'piggy-bank',
    title: { es: 'Reducción de costos', en: 'Cost Reduction' },
    desc: {
      es: 'Automatiza el manejo de llamadas de alto volumen, disminuyendo la sobrecarga operativa y reduciendo significativamente los costos fijos.',
      en: 'Automates high-volume voice handling, reducing operational overhead and fixed staffing costs.',
    },
  },
  {
    id: 'optimizacion-experiencia',
    icon: 'sparkles',
    title: { es: 'Optimización de experiencia', en: 'Experience Optimization' },
    desc: {
      es: 'Personalización de respuestas y servicios en tiempo real según el historial, estado de cuenta y necesidades específicas de cada cliente.',
      en: 'Real-time personalized responses tailored to each caller’s history, account status, and specific needs.',
    },
  },
  {
    id: 'escalabilidad',
    icon: 'trending-up',
    title: { es: 'Escalabilidad', en: 'Instant Scalability' },
    desc: {
      es: 'Escala fácilmente según las necesidades y picos de tu empresa, manejando cientos o miles de llamadas simultáneas sin perder calidad.',
      en: 'Scale effortlessly during demand peaks, handling large simultaneous call volumes with consistent quality.',
    },
  },
  {
    id: 'reduccion-errores',
    icon: 'shield-check',
    title: { es: 'Reducción de errores', en: 'Error Reduction' },
    desc: {
      es: 'Disminución de errores humanos en manejo de emociones durante la llamada, digitación de datos o cumplimiento estricto de guiones y procesos.',
      en: 'Drastically lowers human mistakes in tone consistency, data entry, and regulatory script adherence.',
    },
  },
]

export const VOICE_AI_USE_CASES = [
  {
    id: 'voice-inbound-atencion',
    direction: 'inbound',
    badge: { es: 'Inbound · Voz IA', en: 'Inbound · Voice AI' },
    icon: 'headphones',
    title: { es: 'Atención al Cliente', en: 'Customer Support' },
    shortDesc: {
      es: 'Respuestas instantáneas en tiempo real a consultas frecuentes, estados de solicitud y orientación general 24/7.',
      en: 'Instant real-time voice answers for FAQs, ticket lookups, and general customer guidance 24/7.',
    },
    summary: {
      es: 'Nuestros agentes de voz con NLP atienden llamadas entrantes al instante sin filas de espera, resuelven consultas frecuentes, validan identidad, consultan sistemas internos vía API y transfieren a un asesor humano con resumen completo cuando el caso requiere intervención especializada.',
      en: 'Our NLP voice agents answer inbound calls instantly with zero hold queues—resolving FAQs, checking backend records via API, and escalating to human advisors with a full conversation summary when needed.',
    },
    benefits: {
      es: [
        'Cero tiempos de espera en horarios pico y cobertura continua 24/7.',
        'Integración vía API para consultar estado de pedidos, radicados o cuentas.',
        'Transferencia en caliente a asesores humanos con transcripción previa.',
        'Registro automático del motivo de llamada en tu CRM o mesa de ayuda.',
      ],
      en: [
        'Zero hold queues during peak hours with continuous 24/7 coverage.',
        'API connectivity to look up orders, tickets, or account status live.',
        'Warm transfer to human advisors with an automatic pre-call summary.',
        'Automatic call logging and disposition syncing to your CRM or help desk.',
      ],
    },
    highlights: {
      es: ['Respuesta inmediata', 'NLP natural', 'Escalamiento humano', 'Trazabilidad CRM'],
      en: ['Instant answer', 'Natural NLP', 'Human handoff', 'CRM logging'],
    },
    fullRoute: '/llamadas-ia',
  },
  {
    id: 'voice-inbound-soporte',
    direction: 'inbound',
    badge: { es: 'Inbound · Voz IA', en: 'Inbound · Voice AI' },
    icon: 'wrench',
    title: { es: 'Soporte Técnico', en: 'Technical Support' },
    shortDesc: {
      es: 'Diagnóstico guiado de primer nivel, clasificación automática de incidencias y creación de tickets sin fricción.',
      en: 'Guided Tier-1 troubleshooting, automated incident triage, and frictionless ticket creation.',
    },
    summary: {
      es: 'Automatiza el soporte técnico de primer nivel con agentes de voz que guían verificaciones paso a paso, identifican la severidad del incidente, radican el ticket en tu plataforma y notifican al equipo de ingeniería en casos críticos.',
      en: 'Automate Tier-1 technical support with voice agents that guide diagnostic checks step-by-step, classify severity, open tickets in your help desk, and alert on-call teams for critical incidents.',
    },
    benefits: {
      es: [
        'Resolución autónoma de incidencias repetitivas y reinicios guiados.',
        'Clasificación automática de prioridad y radicación inmediata de tickets.',
        'Reducción de carga para ingenieros y especialistas de nivel 2 y 3.',
        'Transcripción exacta de síntomas reportados por el usuario.',
      ],
      en: [
        'Autonomous resolution of recurring troubleshooting steps.',
        'Automatic priority classification and instant ticket creation.',
        'Reduces workload on Tier-2 and Tier-3 technical specialists.',
        'Accurate transcription of caller-reported technical symptoms.',
      ],
    },
    highlights: {
      es: ['Soporte Nivel 1', 'Radicación automática', 'Alertas críticas', 'Transcripción IA'],
      en: ['Tier-1 triage', 'Auto ticketing', 'Critical alerts', 'AI transcripts'],
    },
    fullRoute: '/llamadas-ia',
  },
  {
    id: 'voice-inbound-citas',
    direction: 'inbound',
    badge: { es: 'Inbound · Salud IA', en: 'Inbound · Healthcare AI' },
    icon: 'calendar-heart',
    title: { es: 'Agendamiento de citas médicas', en: 'Medical Appointment Booking' },
    shortDesc: {
      es: 'Asignación, reprogramación y consulta de citas médicas por voz 24/7 integrado a tu agenda clínica.',
      en: '24/7 voice booking, rescheduling, and availability lookup integrated with your clinical calendar.',
    },
    summary: {
      es: 'Permite que los pacientes llamen en cualquier horario para agendar, confirmar o reprogramar citas por especialidad y sede. El agente de voz consulta disponibilidad en línea, confirma la cita y envía recordatorio con indicaciones de preparación por WhatsApp o SMS.',
      en: 'Let patients call anytime to book, confirm, or reschedule appointments by specialty and branch. The voice agent checks live calendar slots, confirms the visit, and triggers SMS/WhatsApp prep instructions.',
    },
    benefits: {
      es: [
        'Absorbe picos de llamadas de lunes y apertura de agendas sin perder pacientes.',
        'Consulta de disponibilidad real por sede, especialidad y profesional.',
        'Envío automático de preparación de exámenes y ubicación por WhatsApp/SMS.',
        'Transferencia fluida a asesores humanos para autorizaciones complejas.',
      ],
      en: [
        'Absorbs Monday and schedule-opening spikes without dropped patient calls.',
        'Live availability lookup by clinic branch, specialty, and doctor.',
        'Automated WhatsApp/SMS confirmation with exam preparation guidelines.',
        'Smooth handoff to live healthcare advisors for complex authorizations.',
      ],
    },
    highlights: {
      es: ['Agenda 24/7', 'Multi-sede', 'Recordatorio SMS/WA', 'Sector Salud'],
      en: ['24/7 Booking', 'Multi-branch', 'SMS/WA reminders', 'Healthcare'],
    },
    fullRoute: '/llamadas-ia',
  },
  {
    id: 'voice-outbound-confirmacion-citas',
    direction: 'outbound',
    badge: { es: 'Outbound · Voz IA', en: 'Outbound · Voice AI' },
    icon: 'calendar-check',
    title: { es: 'Confirmación y Agendamiento de citas', en: 'Appointment Confirmations & Booking' },
    shortDesc: {
      es: 'Llamadas salientes automáticas para confirmar asistencia a citas médicas o comerciales y reprogramar vacantes al instante.',
      en: 'Automated outbound calls to confirm medical or sales appointments and instantly rebook cancellations.',
    },
    summary: {
      es: 'Reduce drásticamente el ausentismo con llamadas automatizadas que confirman citas médicas o reuniones comerciales 24 a 48 horas antes. Si el cliente necesita cambiar de horario, la IA ofrece espacios libres y actualiza la agenda en tiempo real.',
      en: 'Slash no-show rates with proactive AI voice calls confirming clinical visits or commercial demos 24–48 hours ahead. If a caller needs to reschedule, the AI offers open slots and updates your calendar live.',
    },
    benefits: {
      es: [
        'Confirmación masiva de cientos de citas en minutos con voz natural.',
        'Reprogramación inmediata que libera y reasigna cupos cancelados.',
        'Actualización automática del estado de la cita en tu software o CRM.',
        'Aplica tanto para clínicas e IPS como para equipos comerciales B2B.',
      ],
      en: [
        'Confirms hundreds of appointments in minutes with natural conversational voice.',
        'Instant rescheduling recovers cancelled slots automatically.',
        'Live status updates synced straight to your scheduling tool or CRM.',
        'Works seamlessly for both healthcare networks and B2B sales teams.',
      ],
    },
    highlights: {
      es: ['Menos ausentismo', 'Reprogramación viva', 'Citas médicas & B2B', 'Sync calendario'],
      en: ['Lower no-shows', 'Live rescheduling', 'Medical & B2B', 'Calendar sync'],
    },
    fullRoute: '/llamadas-ia',
  },
  {
    id: 'voice-outbound-leads-datos',
    direction: 'outbound',
    badge: { es: 'Outbound · Comercial', en: 'Outbound · Commercial' },
    icon: 'filter',
    title: { es: 'Precalificación de leads, Encuestas y Datos', en: 'Lead Pre-Qualification, Surveys & Data' },
    shortDesc: {
      es: 'Llama en segundos a leads digitales para precalificarlos, actualiza datos de clientes y ejecuta encuestas de satisfacción a escala.',
      en: 'Call incoming digital leads in seconds to pre-qualify, enrich customer records, and run satisfaction surveys at scale.',
    },
    summary: {
      es: 'Multiplica la velocidad comercial contactando prospectos apenas diligencian un formulario web o pauta. Además, automatiza campañas de encuestas NPS/CSAT y actualización periódica de datos de contacto con almacenamiento estructurado.',
      en: 'Boost speed-to-lead by calling prospects seconds after they submit a web or ad form—plus automate high-volume NPS/CSAT surveys and contact-record validation with structured reporting.',
    },
    benefits: {
      es: [
        'Contacto en menos de 60 segundos tras recibir un lead de Meta, Google o web.',
        'Precalificación por presupuesto, necesidad y urgencia antes de pasar a ventas.',
        'Encuestas telefónicas de satisfacción con resultados tabulados al instante.',
        'Actualización automatizada de correos, direcciones y teléfonos vigentes.',
      ],
      en: [
        'Sub-60-second outbound dialing after receiving a Meta, Google, or web lead.',
        'Structured qualification on budget, need, and timing prior to sales handoff.',
        'Automated CSAT/NPS telephone surveys with instant structured analytics.',
        'Continuous validation of active emails, addresses, and phone numbers.',
      ],
    },
    highlights: {
      es: ['Precalificación leads', 'Encuestas NPS/CSAT', 'Actualización datos', 'Alta velocidad'],
      en: ['Lead scoring', 'NPS/CSAT surveys', 'Data enrichment', 'Speed-to-lead'],
    },
    fullRoute: '/llamadas-ia',
  },
  {
    id: 'voice-outbound-cobranzas-pedidos-eventos',
    direction: 'outbound',
    badge: { es: 'Outbound · Operativo', en: 'Outbound · Operations' },
    icon: 'wallet',
    title: { es: 'Cobranzas, Facturas, Pedidos y Eventos', en: 'Collections, Billing Alerts, Orders & Events' },
    shortDesc: {
      es: 'Recordatorios de facturas próximas a vencer, gestión de cobranzas, confirmación de pedidos y confirmación de asistencia a eventos.',
      en: 'Upcoming invoice reminders, collections outreach, order management confirmations, and event attendance calls.',
    },
    summary: {
      es: 'Automatiza las gestiones salientes de mayor volumen: recordatorios preventivos de facturas próximas a vencer, acuerdos y seguimiento de cobranzas, confirmación de pedidos y logística, y confirmación de asistencia a congresos o webinars.',
      en: 'Automate high-volume outbound workflows: preventive invoice due-date alerts, structured collections follow-ups, order dispatch confirmations, and RSVP verification for corporate events or webinars.',
    },
    benefits: {
      es: [
        'Notificaciones oportunas de facturas próximas a vencer y promesas de pago.',
        'Seguimiento respetuoso y estandarizado de cartera sin desgaste humano.',
        'Confirmación automática de pedidos, direcciones de entrega y novedades.',
        'Confirmación de asistencia a eventos corporativos combinable con SMS/WhatsApp.',
      ],
      en: [
        'Timely upcoming invoice reminders and payment-promise capture.',
        'Consistent, compliant collections outreach without advisor fatigue.',
        'Automated order confirmations, delivery checks, and status updates.',
        'Corporate event RSVP confirmation paired with SMS or WhatsApp reminders.',
      ],
    },
    highlights: {
      es: ['Cobranzas & Facturas', 'Gestión de Pedidos', 'Confirmación Eventos', 'Cientos en paralelo'],
      en: ['Billing & Collections', 'Order Management', 'Event RSVPs', 'Parallel scale'],
    },
    fullRoute: '/llamadas-ia',
  },
]

export const VOICE_QA_SIMULATOR_PRESETS = [
  {
    id: 'soporte',
    label: { es: 'Atención & Soporte', en: 'Support & Service' },
    callsHandled: '4,820',
    auditedPct: '100%',
    avgHandleTime: '2m 14s',
    scriptCompliance: 97,
    sentiment: { positive: 74, neutral: 21, alert: 5 },
    checks: [
      { label: { es: 'Saludo corporativo y validación', en: 'Brand greeting & ID check' }, score: 99 },
      { label: { es: 'Aviso legal / Habeas Data', en: 'Compliance / Disclosure' }, score: 98 },
      { label: { es: 'Resolución en primer contacto', en: 'First-contact resolution' }, score: 94 },
      { label: { es: 'Cierre y encuesta de calidad', en: 'Closing & quality check' }, score: 96 },
    ],
  },
  {
    id: 'salud',
    label: { es: 'Clínicas / Citas', en: 'Healthcare / Booking' },
    callsHandled: '6,340',
    auditedPct: '100%',
    avgHandleTime: '1m 48s',
    scriptCompliance: 98,
    sentiment: { positive: 81, neutral: 16, alert: 3 },
    checks: [
      { label: { es: 'Confirmación sede y especialidad', en: 'Branch & specialty check' }, score: 99 },
      { label: { es: 'Instrucciones de preparación', en: 'Exam prep instructions' }, score: 97 },
      { label: { es: 'Empatía y claridad de voz', en: 'Empathy & voice clarity' }, score: 98 },
      { label: { es: 'Registro correcto en agenda', en: 'Accurate calendar sync' }, score: 99 },
    ],
  },
  {
    id: 'comercial',
    label: { es: 'Cobranzas & Ventas', en: 'Collections & Sales' },
    callsHandled: '3,910',
    auditedPct: '100%',
    avgHandleTime: '2m 36s',
    scriptCompliance: 95,
    sentiment: { positive: 66, neutral: 27, alert: 7 },
    checks: [
      { label: { es: 'Presentación clara de oferta/saldo', en: 'Clear offer/balance pitch' }, score: 97 },
      { label: { es: 'Manejo estructurado de objeciones', en: 'Objection handling' }, score: 93 },
      { label: { es: 'Compromiso / próximo paso agendado', en: 'Commitment / next step' }, score: 95 },
      { label: { es: 'Cumplimiento normativo de guion', en: 'Regulatory compliance' }, score: 98 },
    ],
  },
]

export const CRM_PILLARS = [
  {
    id: 'crm-kanban-pipelines',
    badge: { es: 'Gestión Comercial', en: 'Sales Pipelines' },
    icon: 'layers',
    title: { es: 'Pipelines Kanban y Reportes en Vivo', en: 'Kanban Pipelines & Live Dashboards' },
    shortDesc: {
      es: 'Etapas tipo Kanban 100% configurables, seguimiento de leads, tareas, notas internas y tableros ejecutivos actualizados en tiempo real.',
      en: 'Fully configurable Kanban stages, lead tracking, tasks, internal notes, and real-time executive conversion dashboards.',
    },
    summary: {
      es: 'Diseñamos tu CRM alrededor de tu proceso comercial real, sin módulos innecesarios ni licencias rígidas. Cada oportunidad avanza por etapas Kanban personalizables con historial completo, recordatorios de tareas, notas del equipo y reportes gerenciales de conversión al instante.',
      en: 'We engineer your CRM around your exact commercial workflow without bloated unused modules. Every deal flows through configurable Kanban stages with full activity history, task alerts, team notes, and live executive conversion dashboards.',
    },
    benefits: {
      es: [
        'Múltiples embudos Kanban adaptados a ventas B2B, soporte, cartera o renovaciones.',
        'Historial unificado de llamadas, chats, correos, tareas y notas por oportunidad.',
        'Alertas automáticas de seguimiento para evitar leads enfriados o sin atender.',
        'Dashboards en tiempo real de conversión, origen de leads y metas por asesor.',
      ],
      en: [
        'Multiple Kanban pipelines tailored to B2B sales, support, renewals, or billing.',
        'Unified timeline of calls, chats, emails, tasks, and notes per deal.',
        'Automated follow-up alerts so high-intent leads never go cold.',
        'Real-time dashboards for conversion rates, attribution, and rep quotas.',
      ],
    },
    highlights: {
      es: ['Tableros Kanban', 'Tareas & Notas', 'Reportes en vivo', 'Sin licencias infladas'],
      en: ['Kanban Boards', 'Tasks & Notes', 'Live Dashboards', 'Zero seat bloat'],
    },
    fullRoute: '/crm',
  },
  {
    id: 'crm-bandeja-omnicanal',
    badge: { es: 'Chatwoot + n8n', en: 'Chatwoot + n8n' },
    icon: 'message-square-text',
    title: { es: 'Bandeja Omnicanal Integrada', en: 'Embedded Omnichannel Inbox' },
    shortDesc: {
      es: 'Centraliza WhatsApp, Instagram y Facebook dentro del mismo CRM conectando Chatwoot y n8n por API/webhooks en segundo plano.',
      en: 'Centralize WhatsApp, Instagram, and Facebook inside the CRM itself via Chatwoot and n8n API/webhooks running under the hood.',
    },
    summary: {
      es: 'Tu equipo comercial ya no tiene que alternar entre 4 pestañas. Nuestra interfaz propia de CRM integra una bandeja omnicanal en vivo que sincroniza conversaciones de WhatsApp, Instagram y Facebook usando Chatwoot por debajo y webhooks/APIs orquestados con n8n.',
      en: 'Your sales team never switches tabs again. Our custom CRM interface embeds a unified inbox syncing WhatsApp, Instagram, and Facebook conversations powered by Chatwoot under the hood and n8n webhook/API orchestration.',
    },
    benefits: {
      es: [
        'WhatsApp, Instagram y Facebook visibles junto a la ficha del negocio en el CRM.',
        'Arquitectura robusta con Chatwoot en segundo plano + orquestación n8n.',
        'Asignación automática por asesor y creación instantánea de leads desde el chat.',
        'Cero saltos entre herramientas: responde, etiqueta y mueve el Kanban en la misma pantalla.',
      ],
      en: [
        'WhatsApp, Instagram, and Facebook threads side-by-side with the CRM deal card.',
        'Proven Chatwoot engine under the hood orchestrated via n8n APIs & webhooks.',
        'Automatic advisor assignment and instant lead creation directly from chat.',
        'Zero tab switching: reply, tag, and advance Kanban stages on one screen.',
      ],
    },
    highlights: {
      es: ['WhatsApp + IG + FB', 'Chatwoot por debajo', 'Orquestación n8n', 'Una sola pestaña'],
      en: ['WhatsApp + IG + FB', 'Chatwoot backend', 'n8n orchestration', 'Single workspace'],
    },
    fullRoute: '/crm',
  },
  {
    id: 'crm-plantillas-whatsapp',
    badge: { es: 'n8n → API Meta', en: 'n8n → Meta API' },
    icon: 'mail-check',
    title: { es: 'Gestor de Plantillas de WhatsApp', en: 'WhatsApp Template Manager' },
    shortDesc: {
      es: 'Crea plantillas con categoría, idioma, variables y botones enviadas por webhook a n8n → API de Meta con estados en vivo.',
      en: 'Create templates with category, language, variables, and buttons submitted via n8n webhook to Meta Cloud API with live approval status.',
    },
    summary: {
      es: 'Administra tus plantillas oficiales de WhatsApp Business directamente dentro del CRM sin entrar al administrador complejo de Meta. Define nombre, categoría, idioma, cuerpo con variables dinámicas y botones; el CRM las envía por webhook a n8n → Meta Cloud API y sincroniza automáticamente su estado (Pendiente, Aprobada o Rechazada).',
      en: 'Manage official WhatsApp Business templates directly inside your CRM without navigating Meta Business Manager. Configure name, category, language, variable placeholders, and buttons—submitted via n8n to Meta Cloud API with real-time status syncing (Pending, Approved, Rejected).',
    },
    benefits: {
      es: [
        'Creación guiada de plantillas: nombre, categoría, idioma, texto, variables y botones.',
        'Envío automatizado a revisión oficial mediante webhook n8n → API de Meta.',
        'Sincronización de estados en tiempo real: Pendiente, Aprobada o Rechazada.',
        'Uso inmediato de plantillas aprobadas para seguimientos y reactivaciones masivas.',
      ],
      en: [
        'Guided template builder: name, category, language, body, variables, and buttons.',
        'Automated submission to Meta Cloud API review via n8n webhook.',
        'Real-time approval status tracking: Pending, Approved, or Rejected.',
        'Instant launch of approved templates for follow-ups and outbound campaigns.',
      ],
    },
    highlights: {
      es: ['Variables {{1}}', 'Botones interactivos', 'Estados Meta en vivo', 'Flujo n8n'],
      en: ['{{1}} Variables', 'Interactive buttons', 'Live Meta status', 'n8n pipeline'],
    },
    fullRoute: '/crm',
  },
  {
    id: 'crm-automatizaciones',
    badge: { es: 'Ecosistema Conectado', en: 'Connected Ecosystem' },
    icon: 'shield-check',
    title: { es: 'Automatizaciones, Agendas e IA', en: 'Automations, Calendars & AI' },
    shortDesc: {
      es: 'Conexión nativa con formularios web, agendas comerciales, webhooks, ERP y agentes de Inteligencia Artificial 24/7.',
      en: 'Native integration with web forms, sales calendars, webhooks, ERPs, and 24/7 AI Agents.',
    },
    summary: {
      es: 'Elimina el trabajo manual conectando cada punto de entrada de leads con tu CRM. Cuando un prospecto escribe por WhatsApp, completa un formulario o agenda una cita, n8n y nuestros agentes de IA crean el registro, notifican al asesor y ejecutan seguimientos automáticos.',
      en: 'Eliminate manual data entry by linking every inbound touchpoint to your CRM. Whenever a prospect messages on WhatsApp, fills a form, or books a meeting, n8n and our AI agents log the deal, alert reps, and trigger follow-ups.',
    },
    benefits: {
      es: [
        'Captura automática desde landing pages, Meta Lead Ads, Google Ads y Chatbots.',
        'Sincronización bidireccional con Google Calendar / Outlook para agendamiento.',
        'Disparo de webhooks hacia facturación, ERP o notificaciones por WhatsApp/SMS.',
        'Memoria compartida con Agentes de IA en Postgres para contexto continuo.',
      ],
      en: [
        'Automated lead capture from landing pages, Meta Lead Ads, Google Ads, and Chatbots.',
        'Two-way calendar synchronization with Google Calendar and Outlook.',
        'Outbound webhooks to billing, ERPs, or automated WhatsApp/SMS notifications.',
        'Shared Postgres memory with AI Agents for uninterrupted context.',
      ],
    },
    highlights: {
      es: ['Agendas & Formularios', 'Webhooks & APIs', 'Agentes de IA', 'Postgres / n8n'],
      en: ['Calendars & Forms', 'Webhooks & APIs', 'AI Agents', 'Postgres / n8n'],
    },
    fullRoute: '/crm',
  },
]

export const APPS_WEB_CASES = [
  {
    id: 'app-portales-clientes',
    badge: { es: 'Autogestión 24/7', en: '24/7 Self-Service' },
    icon: 'layers',
    title: { es: 'Portales de Clientes', en: 'Customer Portals' },
    shortDesc: {
      es: 'Espacios seguros con inicio de sesión donde tus clientes consultan pedidos, facturas, radicados, certificados o citas en tiempo real.',
      en: 'Secure authenticated portals where clients check orders, invoices, tickets, documents, or appointments in real time.',
    },
    summary: {
      es: 'Reduce la carga repetitiva de tu equipo de atención ofreciendo un portal web moderno con la identidad de tu marca. Tus clientes acceden desde computador o celular a su historial, descargas, pagos y solicitudes conectadas en vivo a tu base de datos.',
      en: 'Cut repetitive support inquiries with a branded modern web portal. Customers access their live history, downloads, billing status, and requests from desktop or mobile synced straight to your database.',
    },
    benefits: {
      es: [
        'Acceso autenticado por roles para clientes B2B, pacientes o estudiantes.',
        'Consulta en línea de estado de pedidos, cartera, tickets y documentos PDF.',
        'Notificaciones automáticas por WhatsApp o correo ante cambios de estado.',
        'Diseño 100% responsive y alineado a la identidad visual de tu empresa.',
      ],
      en: [
        'Role-based authenticated access for B2B clients, patients, or students.',
        'Live self-service lookup for orders, billing, tickets, and PDF documents.',
        'Automated WhatsApp or email alerts whenever a record changes status.',
        '100% responsive UX tailored to your corporate brand identity.',
      ],
    },
    highlights: {
      es: ['Acceso seguro', 'Descarga PDF', 'Alertas WhatsApp', '100% Responsive'],
      en: ['Secure login', 'PDF downloads', 'WhatsApp alerts', '100% Responsive'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-paneles-internos',
    badge: { es: 'Operación Interna', en: 'Internal Ops' },
    icon: 'eye',
    title: { es: 'Paneles Administrativos Internos', en: 'Internal Admin Dashboards' },
    shortDesc: {
      es: 'Aplicaciones internas a la medida para reemplazar hojas de cálculo: aprobaciones, inventarios, control de SLA y analítica gerencial.',
      en: 'Custom internal web apps built to replace messy spreadsheets: approvals, inventory, SLA tracking, and executive analytics.',
    },
    summary: {
      es: 'Transforma procesos manuales en Excel en plataformas web rápidas, auditables y multiusuario. Controla permisos por área, flujos de aprobación, asignación de tareas y tableros ejecutivos conectados directamente a tus bases de datos SQL o Postgres.',
      en: 'Replace fragile spreadsheets with fast, auditable, multi-user web platforms. Manage team permissions, approval workflows, task assignments, and live KPI dashboards connected directly to SQL or Postgres.',
    },
    benefits: {
      es: [
        'Elimina errores de versiones y archivos compartidos manualmente en Excel.',
        'Control granular de usuarios, roles, bitácora de cambios y exportables.',
        'Visualización en tiempo real de indicadores operativos y financieros.',
        'Escalable módulo a módulo a medida que crece tu compañía.',
      ],
      en: [
        'Eliminates spreadsheet version chaos and manual copy-paste errors.',
        'Granular user roles, audit trails, and structured Excel/CSV exports.',
        'Real-time visibility into operational and financial KPIs.',
        'Modular architecture that scales smoothly as your company grows.',
      ],
    },
    highlights: {
      es: ['Roles & Permisos', 'Cero Excel manual', 'Auditoría', 'Analítica en vivo'],
      en: ['Roles & RBAC', 'Zero manual Excel', 'Audit logs', 'Live analytics'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-formularios-inteligentes',
    badge: { es: 'Captura & Flujos', en: 'Smart Capture' },
    icon: 'search-check',
    title: { es: 'Formularios Inteligentes y Cotizadores', en: 'Smart Forms & Interactive Quoters' },
    shortDesc: {
      es: 'Cotizadores en línea, onboarding digital y formularios con lógica condicional conectados automáticamente a CRM, WhatsApp y n8n.',
      en: 'Interactive online quoters, digital onboarding, and conditional forms synced automatically with CRM, WhatsApp, and n8n.',
    },
    summary: {
      es: 'Convierte más visitantes en clientes con formularios multipaso, cotizadores automáticos con cálculo en vivo, carga segura de documentos y validaciones inteligentes que disparan flujos inmediatos en n8n, CRM y correo corporativo.',
      en: 'Convert more visitors with multi-step onboarding, live interactive pricing calculators, secure document uploads, and smart validations triggering immediate n8n, CRM, and email workflows.',
    },
    benefits: {
      es: [
        'Preguntas dinámicas con lógica condicional según el perfil del cliente.',
        'Cálculo automático de cotizaciones con generación y envío de resumen.',
        'Validación en vivo de campos y carga estructurada de archivos adjuntos.',
        'Envío inmediato por webhook a n8n, CRM y notificaciones por WhatsApp.',
      ],
      en: [
        'Conditional multi-step logic tailored dynamically to each visitor.',
        'Automated quote calculations with instant summary delivery.',
        'Live field validation and structured document upload handling.',
        'Immediate webhook delivery into n8n, your CRM, and WhatsApp alerts.',
      ],
    },
    highlights: {
      es: ['Lógica condicional', 'Cotizadores en vivo', 'Adjuntos seguros', 'Webhooks n8n'],
      en: ['Conditional logic', 'Live quoters', 'Secure uploads', 'n8n webhooks'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-herramientas-operativas',
    badge: { es: 'Integraciones & IA', en: 'Integrations & AI' },
    icon: 'shield-check',
    title: { es: 'Herramientas Operativas Conectadas', en: 'Connected Operational Tools' },
    shortDesc: {
      es: 'Aplicaciones web conectadas a bases de datos, APIs externas, ERPs, automatizaciones n8n y modelos de Inteligencia Artificial.',
      en: 'Bespoke web tools connected to databases, external APIs, ERPs, n8n automations, and AI assistants.',
    },
    summary: {
      es: 'Construimos aplicaciones web a la medida sin depender de plantillas rígidas ni plataformas cerradas. Integramos tus bases de datos (Postgres, MySQL, APIs corporativas), automatizaciones en n8n y capacidades de IA para acelerar procesos críticos del negocio.',
      en: 'We build bespoke web software without rigid templates or vendor lock-in—connecting your Postgres/SQL databases, enterprise APIs, n8n workflows, and AI models to accelerate mission-critical operations.',
    },
    benefits: {
      es: [
        'Arquitectura moderna (React, APIs REST, Postgres) con tiempos de carga ultrarrápidos.',
        'Integración directa con CRMs, Chatwoot, WhatsApp API, n8n y ERPs.',
        'Sin limitaciones de plantillas rígidas ni cobros abusivos por usuario.',
        'Propiedad, documentación clara y evolución continua según tus prioridades.',
      ],
      en: [
        'Modern stack (React, REST APIs, Postgres) engineered for speed.',
        'Direct integration with CRMs, Chatwoot, WhatsApp API, n8n, and ERPs.',
        'No rigid template limitations or runaway per-seat SaaS fees.',
        'Clean documentation and continuous evolution aligned with your roadmap.',
      ],
    },
    highlights: {
      es: ['APIs & Bases de Datos', 'n8n & IA nativos', 'Sin plantillas rígidas', 'Escalable'],
      en: ['APIs & Databases', 'Native n8n & AI', 'Zero rigid templates', 'Scalable'],
    },
    fullRoute: '/apps-web',
  },
]
