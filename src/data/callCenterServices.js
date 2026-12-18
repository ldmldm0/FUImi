/**
 * Las 8 líneas especializadas de Call Center Inbound & Outbound de Fiumi Connect.
 * Cada tarjeta abre su propia mini-ventana modal con resumen ampliado y beneficios clave.
 */
export const CALL_CENTER_SERVICES = [
  {
    id: 'servicio-al-cliente',
    direction: { es: 'Inbound', en: 'Inbound' },
    icon: 'headphones',
    title: {
      es: 'Servicio al cliente',
      en: 'Customer Service',
    },
    shortDesc: {
      es: 'Contestamos llamadas en tu nombre para resolver dudas, atender peticiones y recibir solicitudes de soporte.',
      en: 'We answer calls under your brand to resolve inquiries, handle requests, and log support tickets.',
    },
    summary: {
      es: 'Nuestro equipo de asesores entrenados actúa como una extensión directa de tu empresa, atendiendo llamadas entrantes bajo tus protocolos, guiones de marca y acuerdos de nivel de servicio (SLA). Gestionamos PQRs, soporte de primer nivel, orientación sobre productos y escalamiento estructurado sin tiempos muertos ni pérdida de contexto.',
      en: 'Our trained advisors operate as a direct extension of your brand, handling inbound calls according to your protocols, scripts, and SLAs. We manage inquiries, Tier-1 support, product guidance, and structured escalations without wait bottlenecks or lost context.',
    },
    benefits: {
      es: [
        'Atención en nombre de tu marca con guiones y tono corporativo estandarizado.',
        'Reducción de llamadas abandonadas y mejora inmediata en tiempos de respuesta.',
        'Registro estructurado de cada caso y escalamiento oportuno a áreas internas.',
        'Supervisión continua, auditoría de calidad y reportes claros de gestión.',
      ],
      en: [
        'Brand-aligned phone support following standardized scripts and corporate tone.',
        'Lower call abandonment rates and faster first-response times.',
        'Structured ticket logging and timely escalation to internal teams.',
        'Continuous supervision, quality auditing, and executive performance reports.',
      ],
    },
    highlights: {
      es: ['Línea dedicada o compartida', 'Gestión PQRs & Soporte', 'Control de SLA', 'Reportes periódicos'],
      en: ['Dedicated or shared team', 'Tier-1 Support & PQRs', 'SLA Tracking', 'Executive reporting'],
    },
  },
  {
    id: 'agendamiento-citas-medicas',
    direction: { es: 'Inbound · Salud', en: 'Inbound · Healthcare' },
    icon: 'calendar-heart',
    title: {
      es: 'Agendamiento citas médicas',
      en: 'Medical Appointment Scheduling',
    },
    shortDesc: {
      es: 'Recibimos llamadas de tus pacientes para asignar, confirmar y reprogramar citas con asesores expertos en salud.',
      en: 'We handle patient calls to book, confirm, and reschedule appointments with healthcare-experienced advisors.',
    },
    summary: {
      es: 'Contamos con amplia experiencia atendiendo clínicas, centros de diagnóstico e instituciones de salud. Nuestros asesores gestionan agendas médicas con empatía y precisión, validan requisitos de preparación o convenios, confirman asistencia y reducen el ausentismo mediante recordatorios coordinados por SMS y WhatsApp.',
      en: 'With extensive experience serving clinics, diagnostic centers, and healthcare institutions, our advisors manage clinical schedules with empathy and precision—validating preparation instructions, insurance requirements, confirmations, and no-show reduction via SMS and WhatsApp reminders.',
    },
    benefits: {
      es: [
        'Asesores con experiencia comprobada en protocolos de instituciones de salud.',
        'Cobertura fluida en picos de demanda (lunes, apertura de agendas y temporadas altas).',
        'Disminución de inasistencias integrando recordatorios automáticos por SMS o WhatsApp.',
        'Manejo cuidadoso de información sensible y alta satisfacción del paciente.',
      ],
      en: [
        'Advisors experienced in healthcare institution scheduling protocols.',
        'Smooth overflow coverage during Monday spikes and new schedule releases.',
        'Reduced patient no-shows through integrated SMS and WhatsApp reminders.',
        'Careful handling of sensitive patient data and higher patient satisfaction.',
      ],
    },
    highlights: {
      es: ['Asignación & Reprogramación', 'Validación de requisitos', 'Integración SMS/WhatsApp', 'Sector Salud'],
      en: ['Booking & Rescheduling', 'Requirement checks', 'SMS/WhatsApp reminders', 'Healthcare BPO'],
    },
  },
  {
    id: 'actualizacion-bases-datos',
    direction: { es: 'Outbound · Datos', en: 'Outbound · Data' },
    icon: 'database-zap',
    title: {
      es: 'Actualización bases de datos',
      en: 'Database Updates & Enrichment',
    },
    shortDesc: {
      es: 'Buscamos, confirmamos y actualizamos la información de tus contactos clave, con amplia experiencia en B2B.',
      en: 'We verify, enrich, and update critical contact records with deep B2B validation expertise.',
    },
    summary: {
      es: 'Las bases de datos desactualizadas frenan tus campañas comerciales y de fidelización. Realizamos gestiones telefónicas estructuradas para validar cargos vigentes, teléfonos directos, correos corporativos, sedes y permisos de contacto, entregándote registros depurados y listos para tu CRM.',
      en: 'Outdated databases waste commercial and retention budgets. We execute structured outbound verification calls to confirm current job titles, direct phone numbers, corporate emails, locations, and opt-in preferences—delivering clean, CRM-ready records.',
    },
    benefits: {
      es: [
        'Depuración real mediante confirmación telefónica directa con cada contacto.',
        'Alta especialidad en cargos ejecutivos y tomadores de decisión B2B.',
        'Eliminación de rebotes en email marketing, SMS y llamadas fallidas.',
        'Entrega en formato estructurado listo para importar a tu CRM o ERP.',
      ],
      en: [
        'True data hygiene backed by live telephone verification.',
        'Deep expertise validating B2B executives and decision-makers.',
        'Significant drop in email bounces, failed SMS, and dead dials.',
        'Clean structured delivery ready for immediate CRM or ERP import.',
      ],
    },
    highlights: {
      es: ['Depuración B2B & B2C', 'Confirmación de cargos', 'Validación de correos', 'Formato CRM'],
      en: ['B2B & B2C Hygiene', 'Role verification', 'Email validation', 'CRM-ready export'],
    },
  },
  {
    id: 'encuestas-telefonicas',
    direction: { es: 'Outbound · Analítica', en: 'Outbound · Analytics' },
    icon: 'clipboard-check',
    title: {
      es: 'Encuestas telefónicas',
      en: 'Telephone Surveys',
    },
    shortDesc: {
      es: 'Ejecutamos encuestas de satisfacción, NPS y estudios de mercado con entrega consolidada y resultados gráficos.',
      en: 'We run satisfaction, NPS, and market research surveys with consolidated datasets and visual reporting.',
    },
    summary: {
      es: 'Medir la experiencia real de tus clientes requiere rigor metodológico y buena tasa de respuesta. Diseñamos y ejecutamos campañas de encuestas telefónicas post-servicio, NPS, clima o investigación de mercado, entregando la base consolidada y un informe ejecutivo con gráficos accionables.',
      en: 'Capturing reliable customer feedback requires strong response rates and disciplined execution. We run post-service CSAT, NPS, and market research phone surveys, delivering both raw consolidated data and executive visual reports.',
    },
    benefits: {
      es: [
        'Mayores tasas de respuesta efectiva frente a formularios enviados solo por correo.',
        'Captura fiel de comentarios cualitativos, alertas tempranas y motivos de insatisfacción.',
        'Entrega consolidada de respuestas con tabulación y presentación gráfica de resultados.',
        'Identificación inmediata de clientes en riesgo para activar retención.',
      ],
      en: [
        'Higher completion rates compared to email-only survey links.',
        'Rich capture of qualitative insights and early churn signals.',
        'Consolidated dataset plus clear executive visual charts.',
        'Immediate detection of at-risk accounts to trigger retention actions.',
      ],
    },
    highlights: {
      es: ['NPS & CSAT', 'Estudios de mercado', 'Base consolidada', 'Resultados gráficos'],
      en: ['NPS & CSAT', 'Market research', 'Consolidated data', 'Visual dashboards'],
    },
  },
  {
    id: 'calificacion-leads',
    direction: { es: 'Outbound · Marketing', en: 'Outbound · Marketing' },
    icon: 'filter',
    title: {
      es: 'Calificación de leads',
      en: 'Lead Qualification',
    },
    shortDesc: {
      es: 'Contactamos y filtramos leads de Google, Facebook o tu web para entregarte prospectos calificados según tu meta.',
      en: 'We contact and qualify leads from Google, Meta, or your website and return sales-ready prospects.',
    },
    summary: {
      es: 'La velocidad de contacto define la conversión de tus campañas digitales. Llamamos rápidamente a los prospectos captados en pauta (Google Ads, Meta, landing pages o eventos), aplicamos tus criterios de calificación (necesidad, presupuesto, cargo y urgencia) y devolvemos únicamente oportunidades reales para tu equipo de cierre.',
      en: 'Speed-to-lead determines digital campaign ROI. We rapidly call incoming leads from Google Ads, Meta, landing pages, or events, apply your qualification rubric (need, budget, authority, timing), and hand over verified opportunities to your closers.',
    },
    benefits: {
      es: [
        'Contacto ágil para aprovechar el momento de mayor interés del prospecto.',
        'Ahorro de horas comerciales filtrando curiosos, duplicados o contactos fuera de perfil.',
        'Calificación personalizada según tus reglas B2B o B2C y envío directo al CRM.',
        'Mayor retorno sobre tu inversión en pauta digital y campañas de captación.',
      ],
      en: [
        'Rapid follow-up while prospect buying intent is highest.',
        'Saves sales reps hours by filtering unqualified or duplicate inquiries.',
        'Custom B2B/B2C scoring synced directly to your CRM.',
        'Higher return on paid media and demand-generation spend.',
      ],
    },
    highlights: {
      es: ['Leads Google / Meta / Web', 'Filtros a la medida', 'Entrega al CRM', 'Mejor ROI de pauta'],
      en: ['Google / Meta / Web leads', 'Custom scoring', 'CRM delivery', 'Higher ad ROI'],
    },
  },
  {
    id: 'convocatoria-eventos',
    direction: { es: 'Outbound · Omnicanal', en: 'Outbound · Omnichannel' },
    icon: 'calendar-check',
    title: {
      es: 'Convocatoria a eventos',
      en: 'Event Outreach & Invitations',
    },
    shortDesc: {
      es: 'Impulsamos la asistencia a eventos presenciales o virtuales combinando llamadas, SMS y recordatorios de audio.',
      en: 'Maximize in-person or virtual event attendance combining phone outreach, SMS, and voice reminders.',
    },
    summary: {
      es: 'Asegura quórum y asistencia calificada en congresos, webinars, lanzamientos, desayunos ejecutivos o ferias. Nuestro equipo realiza la invitación telefónica personalizada, registra confirmaciones y refuerza la asistencia horas antes mediante envíos coordinados de SMS y audios masivos.',
      en: 'Ensure qualified attendance at conferences, webinars, product launches, and executive forums. Our team places personalized invitation calls, tracks RSVPs, and reinforces turnout right before the event with coordinated SMS and automated voice reminders.',
    },
    benefits: {
      es: [
        'Cobertura completa para eventos presenciales, híbridos o virtuales.',
        'Estrategia combinada: llamada telefónica + recordatorio SMS + audio masivo.',
        'Seguimiento en vivo de confirmados, interesados y reprogramaciones.',
        'Incremento comprobado en tasa de asistencia real frente a invitaciones pasivas.',
      ],
      en: [
        'Full outreach coverage for in-person, hybrid, or virtual events.',
        'Multi-touch cadence: personal call + SMS reminder + voice drop.',
        'Live RSVP tracking of confirmed attendees and follow-ups.',
        'Proven lift in show-up rate compared to passive email invites.',
      ],
    },
    highlights: {
      es: ['Presencial & Virtual', 'Llamada + SMS + Audio', 'Control de confirmados', 'Alta asistencia'],
      en: ['In-Person & Virtual', 'Call + SMS + Voice', 'Live RSVP tracking', 'High turnout'],
    },
  },
  {
    id: 'agendamiento-citas-comerciales',
    direction: { es: 'Outbound · B2B', en: 'Outbound · B2B' },
    icon: 'briefcase-business',
    title: {
      es: 'Agendamiento de citas comerciales',
      en: 'Commercial Appointment Setting',
    },
    shortDesc: {
      es: 'Contactamos prospectos estratégicos y programamos reuniones calificadas en los calendarios de tu fuerza comercial.',
      en: 'We engage target prospects and book qualified sales meetings directly into your commercial team’s calendars.',
    },
    summary: {
      es: 'Permite que tus ejecutivos de cuenta dediquen el 100% de su tiempo a presentar propuestas y cerrar negocios. Nuestros especialistas de prospección telefónica contactan clientes potenciales, presentan el valor inicial de tu oferta y agendan reuniones presenciales o virtuales directamente en la disponibilidad de tus vendedores.',
      en: 'Free your account executives to spend 100% of their time pitching and closing deals. Our outbound appointment setters reach qualified prospects, introduce your value proposition, and book in-person or virtual meetings directly onto your sales calendars.',
    },
    benefits: {
      es: [
        'Flujo constante de reuniones calificadas sin sobrecargar a tu equipo de cierres.',
        'Integración directa con calendarios y confirmaciones previas para reducir no-shows.',
        'Guiones consultivos enfocados en tomadores de decisión B2B y corporativos.',
        'Trazabilidad de cada contacto, objeción y cita confirmada.',
      ],
      en: [
        'Steady pipeline of qualified meetings without distracting closers.',
        'Direct calendar booking with pre-meeting confirmations to cut no-shows.',
        'Consultative scripts tailored to B2B decision-makers.',
        'Full traceability of every dial, objection, and confirmed meeting.',
      ],
    },
    highlights: {
      es: ['Agenda directa en calendario', 'Prospección consultiva', 'Confirmación previa', 'Enfoque B2B'],
      en: ['Direct calendar sync', 'Consultative outreach', 'Pre-call confirmation', 'B2B focus'],
    },
  },
  {
    id: 'gestion-ventas',
    direction: { es: 'Outbound · Ventas', en: 'Outbound · Sales' },
    icon: 'trending-up',
    title: {
      es: 'Gestión de ventas / Promoción de productos',
      en: 'Sales Management / Product Promotion',
    },
    shortDesc: {
      es: 'Te apoyamos en la venta telefónica, promoción de productos/servicios, renovaciones y cierre comercial.',
      en: 'Dedicated phone sales support for product promotions, renewals, cross-selling, and commercial closing.',
    },
    summary: {
      es: 'Contamos con el talento comercial y la tecnología telefónica adecuados para impulsar la venta directa de tus productos o servicios, reactivar clientes inactivos, gestionar renovaciones o promover lanzamientos. Operamos con metas claras, guiones persuasivos, auditoría de calidad y reportes de conversión.',
      en: 'We provide the commercial talent and telephony infrastructure needed to drive direct sales, reactivate dormant accounts, manage renewals, or promote new launches. Every campaign runs with clear targets, persuasive playbooks, quality auditing, and conversion reporting.',
    },
    benefits: {
      es: [
        'Fuerza de ventas telefónica escalable sin asumir costos fijos de infraestructura.',
        'Campañas de venta directa, cross-selling, up-selling y recuperación de cartera.',
        'Posibilidad de cierre directo en llamada o agendamiento con tus ejecutivos.',
        'Seguimiento diario de KPIs comerciales, conversión y cumplimiento de guion.',
      ],
      en: [
        'Scalable telesales force without fixed infrastructure overhead.',
        'Direct sales, cross-sell, up-sell, and account reactivation campaigns.',
        'Flexible model: direct phone closing or warm handoff to senior reps.',
        'Daily visibility into conversion KPIs and script adherence.',
      ],
    },
    highlights: {
      es: ['Venta directa & Promoción', 'Renovaciones & Cross-sell', 'Metas & KPIs claros', 'Auditoría QA'],
      en: ['Direct Sales & Promos', 'Renewals & Cross-sell', 'Clear KPI targets', 'QA Auditing'],
    },
  },
]
