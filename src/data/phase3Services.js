/**
 * Datos estructurados comerciales (100% libres de jerga técnica interna):
 * - Llamadas con IA & Análisis de Calidad de Llamadas con IA
 * - CRM Personalizado: Simuladores Interactivos por Industria (sin precios ni tutorial paso a paso)
 * - Apps Web a la Medida: Galería visual de ejemplos personalizados con mockups independientes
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
      es: 'Automatiza el manejo de llamadas de alto volumen, disminuyendo la sobrecarga operativa y optimizando tu estructura de atención.',
      en: 'Automates high-volume voice handling, reducing operational overhead and optimizing your support operation.',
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
      es: 'Nuestros agentes de voz con inteligencia conversacional atienden llamadas entrantes al instante sin filas de espera, resuelven consultas frecuentes, validan identidad, consultan tus sistemas en tiempo real y transfieren a un asesor humano con resumen completo cuando el caso requiere atención especializada.',
      en: 'Our conversational AI voice agents answer inbound calls instantly with zero hold queues—resolving FAQs, checking live account details, and escalating to human advisors with a full summary when needed.',
    },
    benefits: {
      es: [
        'Cero tiempos de espera en horarios pico y cobertura continua 24/7.',
        'Sincronización en tiempo real para consultar estado de pedidos, radicados o cuentas.',
        'Transferencia en caliente a asesores humanos con transcripción previa.',
        'Registro automático del motivo de llamada en tu CRM o mesa de ayuda.',
      ],
      en: [
        'Zero hold queues during peak hours with continuous 24/7 coverage.',
        'Real-time synchronization to look up orders, tickets, or account status live.',
        'Warm transfer to human advisors with an automatic pre-call summary.',
        'Automatic call logging and disposition syncing to your CRM or help desk.',
      ],
    },
    highlights: {
      es: ['Respuesta inmediata', 'Voz natural IA', 'Escalamiento humano', 'Trazabilidad CRM'],
      en: ['Instant answer', 'Natural Voice AI', 'Human handoff', 'CRM logging'],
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
      es: 'Automatiza el soporte técnico de primer nivel con agentes de voz que guían verificaciones paso a paso, identifican la severidad del incidente, radican el ticket en tu plataforma y notifican al equipo de soporte en casos críticos.',
      en: 'Automate Tier-1 technical support with voice agents that guide diagnostic checks, classify severity, open tickets in your help desk, and alert on-call teams for critical incidents.',
    },
    benefits: {
      es: [
        'Resolución autónoma de incidencias repetitivas y verificaciones guiadas.',
        'Clasificación automática de prioridad y radicación inmediata de tickets.',
        'Reducción de carga para especialistas de soporte avanzado.',
        'Transcripción exacta de síntomas reportados por el usuario.',
      ],
      en: [
        'Autonomous resolution of recurring troubleshooting steps.',
        'Automatic priority classification and instant ticket creation.',
        'Reduces workload on advanced technical specialists.',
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
        'Actualización automática del estado de la cita en tu agenda o CRM.',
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
      es: 'Multiplica la velocidad comercial contactando prospectos apenas diligencian un formulario web o campaña digital. Además, automatiza encuestas NPS/CSAT y actualización periódica de datos de contacto con almacenamiento estructurado.',
      en: 'Boost speed-to-lead by calling prospects seconds after they submit a web or ad form—plus automate high-volume NPS/CSAT surveys and contact-record validation with structured reporting.',
    },
    benefits: {
      es: [
        'Contacto en menos de 60 segundos tras recibir un prospecto digital.',
        'Precalificación por necesidad, perfil y urgencia antes de pasar a ventas.',
        'Encuestas telefónicas de satisfacción con resultados tabulados al instante.',
        'Actualización automatizada de correos, direcciones y teléfonos vigentes.',
      ],
      en: [
        'Sub-60-second outbound dialing after receiving a digital lead.',
        'Structured qualification on need, fit, and timing prior to sales handoff.',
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
      es: 'Automatiza las gestiones salientes de mayor volumen: recordatorios preventivos de facturas próximas a vencer, acuerdos y seguimiento de cobranzas, confirmación de pedidos y logística, y confirmación de asistencia a congresos o eventos.',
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

/**
 * Simuladores Interactivos de CRM por Industria (demostración visual sin consumo de créditos)
 */
export const CRM_INDUSTRY_SIMULATORS = [
  {
    id: 'clinicas',
    icon: 'calendar-heart',
    name: { es: 'Clínicas y Centros Médicos', en: 'Clinics & Medical Centers' },
    shortTag: { es: 'Sector Salud', en: 'Healthcare' },
    desc: {
      es: 'Explora cómo una clínica gestiona llamadas de pacientes, historial de citas, etiquetas por especialidad y respuestas automáticas de preparación.',
      en: 'Explore how a medical center manages patient calls, clinical history, specialty tags, and automated exam-prep answers.',
    },
    metrics: {
      callsToday: '184',
      answeredRate: '96%',
      avgResponse: '18s',
      recoveredMissed: '27',
      dailyBars: [
        { day: 'Lun', val: 92 },
        { day: 'Mar', val: 78 },
        { day: 'Mié', val: 84 },
        { day: 'Jue', val: 74 },
        { day: 'Vie', val: 88 },
        { day: 'Sáb', val: 52 },
      ],
    },
    recentCalls: [
      { caller: 'María Fernanda Ruiz', topic: { es: 'Agendamiento Cardiología', en: 'Cardiology Booking' }, duration: '2m 10s', status: { es: 'Atendida', en: 'Answered' } },
      { caller: 'Jorge Iván Morales', topic: { es: 'Reprogramación Laboratorio', en: 'Lab Reschedule' }, duration: '1m 42s', status: { es: 'Atendida', en: 'Answered' } },
      { caller: 'Claudia Patricia León', topic: { es: 'Confirmación Odontología', en: 'Dental Confirmation' }, duration: '1m 15s', status: { es: 'Confirmada IA', en: 'AI Confirmed' } },
    ],
    contacts: [
      { id: 'c1', name: 'María Fernanda Ruiz', role: { es: 'Paciente · Sede Norte', en: 'Patient · North Branch' }, phone: '+57 310 442 1920', lastVisit: { es: 'Hoy · 09:30', en: 'Today · 09:30' }, tags: ['Cardiología', 'Paciente VIP'] },
      { id: 'c2', name: 'Jorge Iván Morales', role: { es: 'Paciente · Medicina Prep.', en: 'Patient · Private Plan' }, phone: '+57 315 889 3411', lastVisit: { es: 'Ayer · 15:10', en: 'Yesterday · 15:10' }, tags: ['Laboratorio', 'Control mensual'] },
      { id: 'c3', name: 'Dra. Sofía Benítez', role: { es: 'Socia · Especialista', en: 'Partner · Specialist' }, phone: '+57 300 712 8890', lastVisit: { es: 'Hoy · 08:15', en: 'Today · 08:15' }, tags: ['Equipo Médico', 'Convenio'] },
    ],
    initialTags: ['Cardiología', 'Paciente VIP', 'Laboratorio', 'Control mensual', 'Equipo Médico', 'Convenio'],
    initialQA: [
      {
        id: 'qa1',
        question: { es: '¿Cuál es el horario de toma de muestras de laboratorio?', en: 'What are the lab sample collection hours?' },
        answer: { es: 'Atendemos toma de muestras de lunes a sábado de 6:30 a.m. a 11:00 a.m. en todas nuestras sedes, con ayuno de 8 horas para exámenes de rutina.', en: 'Lab collections run Monday to Saturday from 6:30 AM to 11:00 AM across all branches, with 8-hour fasting for routine panels.' },
      },
      {
        id: 'qa2',
        question: { es: '¿Cómo puedo reprogramar mi cita médica?', en: 'How can I reschedule my medical appointment?' },
        answer: { es: 'Solo indícanos tu número de documento y la nueva franja horaria preferida; verificamos disponibilidad en tiempo real y te confirmamos al instante.', en: 'Simply share your ID number and preferred time window; we check live slot availability and confirm immediately.' },
      },
    ],
  },
  {
    id: 'salon-belleza',
    icon: 'sparkles',
    name: { es: 'Salón de Belleza y Peluquería', en: 'Beauty Salon & Hair Studio' },
    shortTag: { es: 'Belleza & Bienestar', en: 'Beauty & Wellness' },
    desc: {
      es: 'Visualiza cómo un salón centraliza reservas telefónicas y de WhatsApp, clientas frecuentes, etiquetas por tratamiento y respuestas del asistente.',
      en: 'See how a beauty studio centralizes phone and WhatsApp bookings, loyal clients, service tags, and automated assistant replies.',
    },
    metrics: {
      callsToday: '76',
      answeredRate: '98%',
      avgResponse: '12s',
      recoveredMissed: '14',
      dailyBars: [
        { day: 'Lun', val: 45 },
        { day: 'Mar', val: 58 },
        { day: 'Mié', val: 66 },
        { day: 'Jue', val: 82 },
        { day: 'Vie', val: 96 },
        { day: 'Sáb', val: 100 },
      ],
    },
    recentCalls: [
      { caller: 'Valentina Ospina', topic: { es: 'Reserva Balayage + Corte', en: 'Balayage + Cut Booking' }, duration: '1m 55s', status: { es: 'Agendada', en: 'Booked' } },
      { caller: 'Daniela Arango', topic: { es: 'Cambio de hora Manicure', en: 'Manicure Reschedule' }, duration: '1m 08s', status: { es: 'Atendida', en: 'Answered' } },
      { caller: 'Camila Torres', topic: { es: 'Consulta Keratina Orgánica', en: 'Keratin Inquiry' }, duration: '2m 04s', status: { es: 'Atendida IA', en: 'AI Handled' } },
    ],
    contacts: [
      { id: 's1', name: 'Valentina Ospina', role: { es: 'Clienta Frecuente', en: 'Loyal Client' }, phone: '+57 312 650 1122', lastVisit: { es: 'Hace 3 semanas', en: '3 weeks ago' }, tags: ['Colorimetría', 'Clienta VIP'] },
      { id: 's2', name: 'Daniela Arango', role: { es: 'Membresía Spa', en: 'Spa Member' }, phone: '+57 318 441 9033', lastVisit: { es: 'Hoy · 10:00', en: 'Today · 10:00' }, tags: ['Manicure & Spa', 'Membresía'] },
      { id: 's3', name: 'Mateo Herrera', role: { es: 'Estilista Socio', en: 'Partner Stylist' }, phone: '+57 301 552 7781', lastVisit: { es: 'Activo hoy', en: 'Active today' }, tags: ['Estilista', 'Agenda Llena'] },
    ],
    initialTags: ['Colorimetría', 'Clienta VIP', 'Manicure & Spa', 'Membresía', 'Estilista', 'Recordatorio 30d'],
    initialQA: [
      {
        id: 'sqa1',
        question: { es: '¿Cuánto dura una sesión de balayage y qué incluye?', en: 'How long does a balayage session take?' },
        answer: { es: 'El servicio completo dura aproximadamente 3 horas e incluye diagnóstico capilar, coloración personalizada, hidratación profunda y cepillado.', en: 'A full session takes around 3 hours and includes hair diagnosis, custom coloring, deep hydration treatment, and blowout.' },
      },
      {
        id: 'sqa2',
        question: { es: '¿Atienden los domingos o días festivos?', en: 'Are you open on Sundays or holidays?' },
        answer: { es: 'Atendemos de martes a sábado de 8:00 a.m. a 7:30 p.m. y domingos con reserva previa de 9:00 a.m. a 3:00 p.m.', en: 'We are open Tuesday to Saturday 8:00 AM–7:30 PM and Sundays by appointment 9:00 AM–3:00 PM.' },
      },
    ],
  },
  {
    id: 'servicios-b2b',
    icon: 'briefcase-business',
    name: { es: 'Empresas de Servicios / B2B', en: 'B2B Services & Corporate' },
    shortTag: { es: 'Corporativo B2B', en: 'B2B Enterprise' },
    desc: {
      es: 'Descubre cómo un equipo comercial controla llamadas entrantes, cuentas y socios estratégicos, etiquetas de etapa y respuestas del asistente comercial.',
      en: 'Discover how a commercial team tracks inbound calls, accounts & partners, pipeline tags, and automated sales assistant answers.',
    },
    metrics: {
      callsToday: '129',
      answeredRate: '95%',
      avgResponse: '21s',
      recoveredMissed: '19',
      dailyBars: [
        { day: 'Lun', val: 85 },
        { day: 'Mar', val: 94 },
        { day: 'Mié', val: 90 },
        { day: 'Jue', val: 88 },
        { day: 'Vie', val: 72 },
        { day: 'Sáb', val: 28 },
      ],
    },
    recentCalls: [
      { caller: 'Andrés Salgado · Alianza Corp', topic: { es: 'Solicitud demo corporativa', en: 'Enterprise demo request' }, duration: '3m 12s', status: { es: 'Calificada', en: 'Qualified' } },
      { caller: 'Marcela Ruiz · Grupo Andino', topic: { es: 'Seguimiento propuesta anual', en: 'Annual proposal follow-up' }, duration: '2m 45s', status: { es: 'Atendida', en: 'Answered' } },
      { caller: 'Ricardo Vélez · NovaTech', topic: { es: 'Soporte cuenta activa', en: 'Active account support' }, duration: '1m 50s', status: { es: 'Resuelta IA', en: 'AI Resolved' } },
    ],
    contacts: [
      { id: 'b1', name: 'Andrés Salgado', role: { es: 'Director Comercial · Alianza Corp', en: 'Sales Director · Alianza Corp' }, phone: '+57 311 290 4410', lastVisit: { es: 'Hoy · 11:05', en: 'Today · 11:05' }, tags: ['Decisor B2B', 'Demo Agendada'] },
      { id: 'b2', name: 'Marcela Ruiz', role: { es: 'Gerente Ops · Grupo Andino', en: 'Ops Manager · Grupo Andino' }, phone: '+57 316 704 2219', lastVisit: { es: 'Ayer · 16:40', en: 'Yesterday · 16:40' }, tags: ['Propuesta Enviada', 'Prioridad Alta'] },
      { id: 'b3', name: 'Ricardo Vélez', role: { es: 'Socio Estratégico · NovaTech', en: 'Strategic Partner · NovaTech' }, phone: '+57 320 518 6602', lastVisit: { es: 'Hace 2 días', en: '2 days ago' }, tags: ['Socio Canal', 'Cuenta Activa'] },
    ],
    initialTags: ['Decisor B2B', 'Demo Agendada', 'Propuesta Enviada', 'Prioridad Alta', 'Socio Canal', 'Cuenta Activa'],
    initialQA: [
      {
        id: 'bqa1',
        question: { es: '¿Pueden integrar el CRM con nuestras líneas y WhatsApp corporativo?', en: 'Can the CRM connect with our phone lines and corporate WhatsApp?' },
        answer: { es: 'Sí, centralizamos tus canales digitales y llamadas en una sola interfaz con sincronización en tiempo real y reportes ejecutivos.', en: 'Yes—we unify your digital channels and voice lines inside a single workspace with real-time sync and executive reporting.' },
      },
      {
        id: 'bqa2',
        question: { es: '¿Cómo agendamos una sesión de diagnóstico para nuestra empresa?', en: 'How do we schedule a discovery session for our company?' },
        answer: { es: 'Compártenos tu nombre, empresa y disponibilidad; nuestro equipo te agenda una demostración personalizada adaptada a tu industria.', en: 'Share your name, company, and preferred slot—our team will book a custom demonstration tailored to your industry.' },
      },
    ],
  },
]

export const CRM_PILLARS = [
  {
    id: 'crm-omnicanal-integrado',
    badge: { es: 'Plataforma Omnicanal Integrada', en: 'Integrated Omnichannel Hub' },
    icon: 'message-square-text',
    title: { es: 'Gestión comercial y canales en una sola pantalla', en: 'Sales & channels inside one unified screen' },
    shortDesc: {
      es: 'Centraliza llamadas, WhatsApp, Instagram y Facebook dentro de tu propio CRM para que el equipo nunca salte entre herramientas.',
      en: 'Centralize calls, WhatsApp, Instagram, and Facebook inside your custom CRM so your team never jumps between tools.',
    },
    summary: {
      es: 'Diseñamos tu CRM personalizado alrededor de tu operación real. Toda la actividad de llamadas, mensajería, contactos, socios y etiquetas convive en una interfaz limpia con sincronización en tiempo real.',
      en: 'We build your custom CRM around your real operation. All calls, messages, contacts, partners, and segmentation tags live together in one clean workspace with real-time synchronization.',
    },
    benefits: {
      es: [
        'Conexión directa con canales digitales y telefonía en una sola vista.',
        'Historial completo de clientes, pacientes o socios sin perder contexto.',
        'Etiquetas personalizadas y segmentación para campañas y seguimientos.',
        'Tableros claros de llamadas atendidas, productividad y resultados.',
      ],
      en: [
        'Direct connection with digital channels and voice inside one workspace.',
        'Complete history for clients, patients, or partners with zero lost context.',
        'Custom tags and segmentation for targeted follow-ups and campaigns.',
        'Clear dashboards tracking answered calls, activity, and outcomes.',
      ],
    },
    highlights: {
      es: ['Una sola interfaz', 'Contactos y socios', 'Etiquetas a medida', 'Métricas en vivo'],
      en: ['Single workspace', 'Contacts & partners', 'Custom tags', 'Live metrics'],
    },
    fullRoute: '/crm',
  },
  {
    id: 'crm-automatizacion-ia',
    badge: { es: 'IA & Automatización a Medida', en: 'Custom AI & Automation' },
    icon: 'shield-check',
    title: { es: 'Agente de IA configurable y automatizaciones de procesos', en: 'Configurable AI Assistant & Process Automations' },
    shortDesc: {
      es: 'Edita las preguntas y respuestas de tu asistente inteligente y activa flujos automatizados a medida para agendas, recordatorios y seguimiento.',
      en: 'Manage your AI assistant’s Q&A knowledge directly and trigger custom automated workflows for calendars, reminders, and follow-ups.',
    },
    summary: {
      es: 'Tu equipo mantiene el control total del conocimiento de su asistente inteligente sin depender de terceros para cambiar un horario, una sede o una respuesta frecuente, combinándolo con automatizaciones de distintos procesos.',
      en: 'Your team keeps full control over your AI assistant’s knowledge—updating hours, locations, or FAQs anytime—while connecting tailored automations across scheduling, reminders, and follow-ups.',
    },
    benefits: {
      es: [
        'Panel intuitivo para actualizar preguntas y respuestas del asistente 24/7.',
        'Automatizaciones de distintos procesos: recordatorios, citas y alertas internas.',
        'Envío y gestión centralizada de plantillas oficiales de WhatsApp.',
        'Adaptado 100% a la operación de clínicas, salones, comercios o empresas B2B.',
      ],
      en: [
        'Intuitive panel to update your 24/7 assistant’s questions and answers anytime.',
        'Custom process automations for reminders, appointments, and internal alerts.',
        'Centralized management of official WhatsApp messaging templates.',
        'Tailored 100% to clinics, salons, retail, or B2B enterprises.',
      ],
    },
    highlights: {
      es: ['Respuestas del bot', 'Flujos automatizados', 'Plantillas WhatsApp', '100% adaptable'],
      en: ['Bot Q&A editor', 'Automated flows', 'WhatsApp templates', '100% adaptable'],
    },
    fullRoute: '/crm',
  },
]

/**
 * Galería visual de proyectos 100% personalizados para la subpágina Apps Web
 */
export const APPS_WEB_GALLERY = [
  {
    id: 'app-mini-tienda',
    badge: { es: 'E-Commerce a Medida', en: 'Custom E-Commerce' },
    icon: 'shopping-bag',
    image: './images/apps/ecommerce-mockup.jpg',
    title: { es: 'Mini-tienda online personalizada', en: 'Custom Online Mini-Store' },
    shortDesc: {
      es: 'Tienda digital rápida y elegante con catálogo filtrable, carrito interactivo, pagos en línea y confirmación directa de pedidos.',
      en: 'Fast, refined digital storefront with filterable catalog, interactive cart, online checkout, and automated order confirmations.',
    },
    specs: {
      es: ['Catálogo administrable', 'Carrito y pagos en línea', 'Alertas por WhatsApp', '100% diseño propio'],
      en: ['Manageable catalog', 'Cart & online checkout', 'WhatsApp alerts', '100% custom design'],
    },
    summary: {
      es: 'Desarrollamos mini-tiendas online 100% personalizadas alrededor de tu catálogo y modelo de venta (B2C o B2B), sin plantillas genéricas. Conecta inventario, pasarelas de pago y confirmaciones automáticas por correo o WhatsApp en tiempo real.',
      en: 'We build 100% bespoke online mini-stores around your catalog and B2C/B2B checkout flow without generic templates—connecting inventory, payment gateways, and automated order notifications in real time.',
    },
    benefits: {
      es: [
        'Catálogo visual optimizado para vender desde celular y computador.',
        'Carrito ágil, cálculo de envíos y pasarelas de pago locales o internacionales.',
        'Confirmación automática de pedidos al cliente y notificación a tu equipo.',
        'Sincronización en tiempo real con tu inventario o CRM comercial.',
      ],
      en: [
        'Mobile-first visual catalog designed for frictionless conversions.',
        'Fast cart, shipping calculation, and local/international payment gateways.',
        'Automated customer order confirmations and instant team notifications.',
        'Real-time synchronization with your inventory or commercial CRM.',
      ],
    },
    highlights: {
      es: ['Diseño 100% propio', 'Pagos integrados', 'Móvil optimizado', 'Sync con pedidos'],
      en: ['100% bespoke UI', 'Integrated payments', 'Mobile-first', 'Order sync'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-blog-noticias',
    badge: { es: 'Contenido & SEO', en: 'Editorial & SEO' },
    icon: 'mail-check',
    image: './images/apps/blog-portal-mockup.jpg',
    title: { es: 'Blog / Portal de noticias corporativo', en: 'Corporate Blog & News Portal' },
    shortDesc: {
      es: 'Plataforma editorial veloz con artículos destacados, buscador en vivo, categorías, etiquetas y estructura lista para publicación periódica.',
      en: 'High-speed editorial portal with featured stories, live search, categories, tags, and an architecture ready for recurring publishing.',
    },
    specs: {
      es: ['Buscador y categorías', 'SEO técnico avanzado', 'Publicación automatizada', 'Lectura rápida'],
      en: ['Search & categories', 'Technical SEO ready', 'Automated publishing', 'Fast reading UX'],
    },
    summary: {
      es: 'Creamos portales de noticias y blogs corporativos diseñados para posicionar tu marca en buscadores, educar a tus prospectos y convertir lectores en clientes mediante llamados a la acción inteligentes y publicación continua.',
      en: 'We craft corporate blogs and news portals built to rank in search engines, educate buyers, and convert readers into leads with smart CTAs and streamlined recurring publishing.',
    },
    benefits: {
      es: [
        'Portada editorial limpia con artículos destacados, filtros y paginación.',
        'Arquitectura lista para recibir artículos periódicos de forma ágil.',
        'Optimización de velocidad y SEO técnico para captar tráfico orgánico.',
        'Integración directa con formularios de suscripción y asistente inteligente.',
      ],
      en: [
        'Clean editorial homepage with featured stories, filters, and pagination.',
        'Streamlined structure ready for recurring automated article publishing.',
        'High-speed performance and technical SEO for organic traffic growth.',
        'Direct integration with lead forms and intelligent chat assistants.',
      ],
    },
    highlights: {
      es: ['SEO optimizado', 'Filtros & Tags', 'Publicación continua', 'Alta velocidad'],
      en: ['SEO optimized', 'Filters & Tags', 'Recurring publishing', 'High speed'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-portal-reservas',
    badge: { es: 'Autogestión 24/7', en: '24/7 Self-Service' },
    icon: 'calendar-check',
    image: './images/apps/client-portal-mockup.jpg',
    title: { es: 'Portal de clientes y reservas', en: 'Client & Booking Portal' },
    shortDesc: {
      es: 'Espacio privado donde tus clientes o pacientes agendan citas, consultan historial, descargan facturas PDF y reciben recordatorios.',
      en: 'Private self-service space where clients or patients book appointments, view history, download PDF invoices, and get reminders.',
    },
    specs: {
      es: ['Acceso por usuario', 'Reservas en línea', 'Descarga de PDF', 'Recordatorios automáticos'],
      en: ['User authentication', 'Live bookings', 'PDF downloads', 'Smart reminders'],
    },
    summary: {
      es: 'Reduce la carga operativa ofreciendo a tus clientes un portal privado con la identidad de tu empresa. Pueden reservar horarios disponibles, revisar estados de cuenta o servicios y descargar soportes PDF 24/7 desde cualquier dispositivo.',
      en: 'Reduce manual inquiries with a branded client portal. Customers can book open slots, review service/billing status, and download PDF documents 24/7 from any device.',
    },
    benefits: {
      es: [
        'Agenda en línea sincronizada en tiempo real con disponibilidad real.',
        'Descarga segura de facturas, certificados, recibos o resultados en PDF.',
        'Confirmaciones y recordatorios automáticos por WhatsApp o correo.',
        'Acceso personalizado por tipo de cliente, paciente o empresa aliada.',
      ],
      en: [
        'Online booking calendar synced in real time with actual availability.',
        'Secure PDF downloads for invoices, certificates, receipts, or reports.',
        'Automated confirmations and reminders via WhatsApp or email.',
        'Role-based access tailored to clients, patients, or corporate partners.',
      ],
    },
    highlights: {
      es: ['Agenda interactiva', 'Facturas PDF', 'Acceso privado', 'Alertas 24/7'],
      en: ['Interactive calendar', 'PDF Invoices', 'Private login', '24/7 Alerts'],
    },
    fullRoute: '/apps-web',
  },
  {
    id: 'app-panel-administrativo',
    badge: { es: 'Control Operativo', en: 'Operations Control' },
    icon: 'eye',
    image: './images/apps/admin-dashboard-mockup.jpg',
    title: { es: 'Panel administrativo / Dashboard operativo', en: 'Admin Panel & Operations Dashboard' },
    shortDesc: {
      es: 'Tablero interno a la medida para reemplazar hojas de cálculo: KPIs en vivo, control de equipos, aprobaciones, inventarios y reportes.',
      en: 'Bespoke internal dashboard built to replace manual spreadsheets: live KPIs, team tracking, approvals, inventory, and reports.',
    },
    specs: {
      es: ['KPIs en tiempo real', 'Roles y permisos', 'Flujos de aprobación', 'Reportes exportables'],
      en: ['Real-time KPIs', 'Roles & permissions', 'Approval flows', 'Exportable reports'],
    },
    summary: {
      es: 'Centraliza el control operativo de tu empresa en un panel administrativo hecho 100% a la medida. Reemplaza archivos dispersos por indicadores claros, asignación de responsables, auditoría de cambios y reportes descargables.',
      en: 'Centralize company operations inside a 100% custom admin dashboard. Replace scattered spreadsheets with live KPIs, task ownership, audit logs, and exportable executive reports.',
    },
    benefits: {
      es: [
        'Visualización inmediata de métricas clave, metas y eficiencia por equipo.',
        'Control de accesos por rol (gerencia, supervisión, operación).',
        'Conexión directa con tus sistemas actuales y flujos automatizados a medida.',
        'Escalable módulo por módulo sin depender de software rígido.',
      ],
      en: [
        'Instant visibility into core metrics, targets, and team efficiency.',
        'Granular role permissions (leadership, supervision, operations).',
        'Direct connection with your existing tools and custom automated flows.',
        'Modular growth without rigid off-the-shelf software limitations.',
      ],
    },
    highlights: {
      es: ['Tableros ejecutivos', 'Multiusuario', 'Cero Excel manual', '100% escalable'],
      en: ['Executive charts', 'Multi-user', 'Zero manual Excel', '100% scalable'],
    },
    fullRoute: '/apps-web',
  },
]
