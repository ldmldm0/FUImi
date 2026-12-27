/**
 * Datos estructurados de la FASE 2 de Fiumi Connect:
 * - Chat Multiagente (Características, Agente y Supervisor)
 * - Mensajería masiva (SMS, Audios masivos, E-mail Masivo)
 * - B2B & Prospekta B2B (Metodología, Mini-dashboard interactivo y filtros)
 */

export const CHAT_MULTIAGENTE_PILLARS = [
  {
    id: 'plataforma-omnicanal',
    badge: { es: 'Plataforma Omnicanal', en: 'Omnichannel Platform' },
    icon: 'layers',
    title: {
      es: 'Centralización & Características',
      en: 'Centralization & Core Features',
    },
    shortDesc: {
      es: 'WhatsApp Oficial o Convencional más canales digitales (Instagram, Facebook, Web) con distribución automática de carga y soporte multimedia completo.',
      en: 'Official or Conventional WhatsApp plus digital channels (Instagram, Facebook, Web) with automatic load distribution and full multimedia support.',
    },
    summary: {
      es: 'Nuestra plataforma Multichat centraliza conversaciones desde múltiples canales y las asigna automáticamente a asesores en línea mediante distribución de carga. Soporta WhatsApp Oficial o Convencional (incluso con tu número existente), respuestas automáticas de bienvenida y fuera de horario, Chatbot Menú, Bot de encuesta de satisfacción al cierre y publicación de estados de WhatsApp 7×24.',
      en: 'Our Multichat platform centralizes customer conversations across digital channels and distributes them automatically to online advisors. Supports Official or Conventional WhatsApp (including your existing number), automated welcome and after-hours replies, Menu Chatbot, post-chat CSAT survey bot, and 24/7 operation.',
    },
    benefits: {
      es: [
        'Envío y recepción multimedia: texto, imágenes, emojis, audios, PDF, PowerPoint y geolocalización.',
        'Respuestas automáticas de bienvenida, mensajes fuera de horario e integración con Chatbot Menú.',
        'Bot de encuesta de satisfacción automático al finalizar cada conversación.',
        'Línea Oficial o Convencional 24×7 con control de horarios y publicación de estados WhatsApp.',
      ],
      en: [
        'Full multimedia messaging: text, images, emojis, audio notes, PDF, PowerPoint, and geolocation.',
        'Automated welcome/after-hours replies and seamless Menu Chatbot integration.',
        'Automatic post-conversation customer satisfaction (CSAT) survey bot.',
        '24/7 Official or Conventional WhatsApp line with schedule controls and status publishing.',
      ],
    },
    highlights: {
      es: ['WhatsApp Oficial/Convencional', 'Multimedia completa', 'Chatbot Menú + Encuesta', 'Servicio 24×7'],
      en: ['Official/Conventional WhatsApp', 'Full Multimedia', 'Menu & Survey Bots', '24/7 Service'],
    },
    fullRoute: '/chat-multiagente',
  },
  {
    id: 'vista-agente',
    badge: { es: 'Productividad', en: 'Advisor Workspace' },
    icon: 'user-check',
    title: {
      es: 'Herramientas para el Agente',
      en: 'Agent Workspace Tools',
    },
    shortDesc: {
      es: 'Tablero individual de estadísticas, respuestas rápidas, archivos frecuentes, transferencia de chats, programación de seguimientos y agenda de contactos.',
      en: 'Individual KPI panel, canned responses, frequent file library, chat transfers, scheduled follow-ups, and built-in contact directory.',
    },
    summary: {
      es: 'Cada asesor trabaja desde una consola limpia y rápida con visibilidad de conversaciones pendientes, otros asesores activos, biblioteca de respuestas rápidas y archivos frecuentes (PDF, catálogos, presentaciones), transferencia fluida de casos, pausa de sesión, seguimiento programado y cierre con calificación de gestión.',
      en: 'Every advisor operates in a streamlined console featuring pending conversation counters, active colleague visibility, quick-reply and frequent-file libraries, seamless chat transfers, break/pause states, scheduled follow-ups, and structured conversation closing tags.',
    },
    benefits: {
      es: [
        'Tablero individual con indicador de conversaciones pendientes y asesores activos.',
        'Biblioteca de respuestas rápidas y archivos frecuentes para responder en segundos.',
        'Transferencia de conversaciones, pausa de sesión y programación de seguimientos.',
        'Cierre con calificación de gestión y agenda corporativa de contactos integrada.',
      ],
      en: [
        'Personal dashboard with pending queues and live online advisor indicators.',
        'Shared library of quick replies and frequent documents to respond in seconds.',
        'Warm chat transfers, session pause states, and scheduled customer follow-ups.',
        'Structured resolution tagging and integrated corporate contact directory.',
      ],
    },
    highlights: {
      es: ['Respuestas rápidas', 'Archivos frecuentes', 'Transferencia ágil', 'Seguimiento programado'],
      en: ['Quick replies', 'Frequent files', 'Warm transfers', 'Scheduled follow-ups'],
    },
    fullRoute: '/chat-multiagente',
  },
  {
    id: 'vista-supervisor',
    badge: { es: 'Gobierno en Vivo', en: 'Live Governance' },
    icon: 'eye',
    title: {
      es: 'Monitoreo de Supervisor en Tiempo Real',
      en: 'Real-Time Supervisor Monitoring',
    },
    shortDesc: {
      es: 'Estadísticas consolidadas, monitoreo en línea de conversaciones, reasignación entre agentes, control de horarios y configuración ilimitada de tipificaciones.',
      en: 'Consolidated analytics, live conversation monitoring, agent reassignment, shift schedule controls, and unlimited closing disposition tags.',
    },
    summary: {
      es: 'Los supervisores acceden a un tablero consolidado para monitorear conversaciones en vivo, visualizar asesores en línea y chats sin leer, transferir conversaciones entre agentes, auditar el cumplimiento de horarios, revisar reportes de calificación de cierre y controlar seguimientos programados y estados de WhatsApp.',
      en: 'Supervisors gain a consolidated live command panel to monitor active threads, inspect online advisors and unread queues, reassign chats across agents, audit shift schedules, review resolution reports, and manage scheduled follow-ups and WhatsApp statuses.',
    },
    benefits: {
      es: [
        'Tablero consolidado y monitoreo en línea de todas las conversaciones de agentes.',
        'Detalle de asesores conectados, chats sin leer e indicador de carga por agente.',
        'Transferencia directa entre agentes y control de horarios operativos.',
        'Configuración ilimitada de calificaciones de cierre, reportes y seguimiento de citas.',
      ],
      en: [
        'Consolidated KPI dashboard and live monitoring across all active advisor chats.',
        'Live view of online advisors, unread messages, and per-agent conversation volume.',
        'Direct supervisor reassignment between agents and shift schedule governance.',
        'Unlimited disposition categories, closing reports, and follow-up oversight.',
      ],
    },
    highlights: {
      es: ['Monitoreo en vivo', 'Reasignación inmediata', 'Tipificaciones ilimitadas', 'Reportes consolidados'],
      en: ['Live monitoring', 'Instant reassignment', 'Unlimited tags', 'Consolidated reports'],
    },
    fullRoute: '/chat-multiagente',
  },
]

export const CHAT_MULTIAGENTE_CHANNELS = [
  { name: 'WhatsApp Oficial Corporativo', tag: { es: 'Principal', en: 'Primary' } },
  { name: 'WhatsApp Convencional', tag: { es: 'Número propio', en: 'Own number' } },
  { name: 'Instagram DM', tag: { es: 'Redes', en: 'Social' } },
  { name: 'Facebook Messenger', tag: { es: 'Redes', en: 'Social' } },
  { name: 'Chat Web', tag: { es: 'Sitio web', en: 'Website' } },
  { name: 'Chatbot Menú & Encuesta', tag: { es: 'Integrado', en: 'Built-in' } },
]

export const MESSAGING_CHANNELS = [
  {
    id: 'sms-masivos',
    serviceValue: {
      es: 'Envíos de mensajes de texto (SMS)',
      en: 'Bulk Text Messages (SMS)',
    },
    badge: { es: 'SMS · Doble Vía & Masivo', en: 'SMS · Two-Way & Bulk' },
    icon: 'message-square-text',
    title: {
      es: 'Envíos de mensajes de texto (SMS)',
      en: 'Bulk Text Messages (SMS)',
    },
    shortDesc: {
      es: 'SMS masivos inmediatos o programados (160 o hasta 640 caracteres), doble vía con reporte de respuestas y enlaces directos a WhatsApp o tu sitio web.',
      en: 'Immediate or scheduled bulk SMS (160 or up to 640 characters), two-way customer reply reporting, and direct links to WhatsApp or your website.',
    },
    summary: {
      es: 'Contamos con una plataforma empresarial para envíos masivos de SMS a celulares, inmediatos o programados para cualquier hora y día de la semana. Soportamos mensajes de doble vía (recibimos las respuestas de tus clientes y te entregamos el reporte consolidado), SMS simples de hasta 160 caracteres o extendidos hasta 640 caracteres (tarificados cada 160 caracteres), e inclusión de enlaces a tu página web o a un número de WhatsApp para conexión directa con un asesor.',
      en: 'Enterprise bulk SMS platform supporting instant or scheduled delivery 24/7. Includes two-way messaging with full client reply reporting, standard 160-character or extended up to 640-character messages (billed per 160-character segment), plus clickable links to your website or directly into a WhatsApp advisor chat.',
    },
    benefits: {
      es: [
        'SMS de doble vía: permite que tus clientes respondan y recibe reporte completo de sus mensajes.',
        'Envíos inmediatos o programados cualquier día y hora de la semana.',
        'Mensajes simples (hasta 160 caracteres) o extendidos (hasta 640 caracteres, cobro cada 160).',
        'Inclusión de enlaces directos a tu sitio web o a WhatsApp para conversar con un asesor.',
      ],
      en: [
        'Two-way SMS: collect customer replies and receive a full consolidated response report.',
        'Instant or scheduled delivery any day and hour of the week.',
        'Standard SMS (up to 160 chars) or extended (up to 640 chars, billed per 160 chars).',
        'Embed direct links to your web landing page or a WhatsApp advisor line.',
      ],
    },
    highlights: {
      es: ['Doble vía con reporte', '160 o hasta 640 caracteres', 'Link a WhatsApp o Web', 'Programación 24/7'],
      en: ['Two-way reply report', '160 to 640 chars', 'WhatsApp / Web links', '24/7 Scheduling'],
    },
    fullRoute: '/mensajeria',
  },
  {
    id: 'audios-masivos',
    serviceValue: {
      es: 'Audios masivos',
      en: 'Automated Mass Voice Drops',
    },
    badge: { es: 'Voz Automatizada', en: 'Automated Voice' },
    icon: 'volume-2',
    title: {
      es: 'Audios masivos',
      en: 'Automated Mass Voice Drops',
    },
    shortDesc: {
      es: 'Llamadas automatizadas y masivas a teléfonos fijos y celulares a cientos de destinatarios por minuto, con reporte de contestación y tiempo de escucha.',
      en: 'Scheduled automated outbound voice calls to landlines and mobiles reaching hundreds per minute, with answer and listen-duration reporting.',
    },
    summary: {
      es: 'Programamos la generación de llamadas automatizadas y masivas para conectar eficientemente con tus clientes y entregar el mensaje exacto en voz. Solo nos entregas tu archivo de audio y lo hacemos llegar a teléfonos fijos y celulares a una velocidad de cientos de destinatarios por minuto, entregándote reporte detallado de qué clientes contestaron y cuántos segundos escucharon tu mensaje al aire.',
      en: 'We schedule automated mass voice calls so your exact spoken announcement reaches customers reliably. Simply provide your audio file and we broadcast it to both landlines and mobile numbers at hundreds of recipients per minute—delivering a detailed report of who answered and exact listen duration.',
    },
    benefits: {
      es: [
        'Cobertura simultánea en teléfonos fijos y celulares a gran velocidad.',
        'Capacidad de alcance de cientos de destinatarios por minuto.',
        'Despliegue sencillo: nos entregas el archivo de audio y programamos la campaña.',
        'Reporte exacto de contestación y tiempo que cada cliente permaneció al aire.',
      ],
      en: [
        'Simultaneous reach across both landlines and mobile phones.',
        'High-throughput broadcasting reaching hundreds of recipients per minute.',
        'Turnkey workflow: share your audio file and choose your launch window.',
        'Detailed reporting on answered calls and exact seconds listened on air.',
      ],
    },
    highlights: {
      es: ['Fijos y celulares', 'Cientos/minuto', 'Reporte tiempo al aire', 'Recordatorios y avisos'],
      en: ['Landlines & mobiles', 'Hundreds/minute', 'Listen-time analytics', 'Alerts & reminders'],
    },
    fullRoute: '/mensajeria',
  },
  {
    id: 'email-masivo',
    serviceValue: {
      es: 'E-mail masivo',
      en: 'Enterprise Bulk Email',
    },
    badge: { es: 'HTML & Analítica', en: 'HTML & Analytics' },
    icon: 'mail-check',
    title: {
      es: 'E-mail Masivo',
      en: 'Enterprise Bulk Email',
    },
    shortDesc: {
      es: 'Envíos en segundos con diseño HTML incluido si lo necesitas, reportes de aperturas, ranking de clics y geolocalización. Gestionado o autogestionable.',
      en: 'High-speed HTML email delivery with optional template design, open/click/geo analytics, and choice of managed service or self-service access.',
    },
    summary: {
      es: 'Enviamos en segundos tus comunicados y campañas corporativas directamente a las bandejas de entrada de tus clientes. Solo necesitamos tu plantilla HTML —o si no cuentas con una, nuestro equipo la diseña por ti—. Al finalizar, recibes un reporte completo con aperturas, clics por enlace, ranking de vínculos más activos y geolocalización. Podemos gestionar los envíos por ti o darte acceso directo a la plataforma.',
      en: 'Deliver corporate campaigns and updates in seconds. Supply your HTML template—or let our team design one for you—and receive rich activity analytics including opens, per-link clicks, top-performing link rankings, and recipient geolocation. Available as a managed service or direct platform access.',
    },
    benefits: {
      es: [
        'Envío corporativo en segundos con apoyo de diseño HTML si no tienes plantilla.',
        'Reporte detallado: aperturas, quién hizo clic en cada enlace y ranking de vínculos.',
        'Indicadores de localización geográfica de tus lectores para optimizar campañas.',
        'Flexibilidad total: operamos los envíos por ti o te damos acceso a la plataforma.',
      ],
      en: [
        'High-speed delivery with in-house HTML email design support when needed.',
        'Detailed reporting: opens, per-link clicks, and most-clicked link rankings.',
        'Geographic reader insights to optimize regional messaging and timing.',
        'Flexible model: fully managed by Fiumi Connect or direct self-service access.',
      ],
    },
    highlights: {
      es: ['Diseño HTML opcional', 'Aperturas & Ranking clics', 'Geolocalización', 'Gestionado o plataforma'],
      en: ['Optional HTML design', 'Opens & Click ranking', 'Geolocation', 'Managed or self-serve'],
    },
    fullRoute: '/mensajeria',
  },
]

export const B2B_PILLARS = [
  {
    id: 'investigacion-cuentas',
    badge: { es: 'Paso 01 · Prospekta B2B', en: 'Step 01 · Prospekta B2B' },
    icon: 'search-check',
    title: {
      es: 'Investigación de empresas y cuentas objetivo',
      en: 'Target Account & Company Research',
    },
    shortDesc: {
      es: 'Construimos el universo exacto de empresas según país, sector, tamaño y perfil de cliente ideal (ICP) con líneas corporativas confirmadas.',
      en: 'We map your exact target company universe by country, industry, size, and Ideal Customer Profile (ICP) with verified corporate lines.',
    },
    summary: {
      es: 'Combinamos la experiencia de Fiumi Connect en inteligencia comercial con la metodología de Prospekta B2B (prospektab2b.com) para investigar digitalmente múltiples fuentes y estructurar tu listado de cuentas objetivo por país, sector económico y tamaño de organización.',
      en: 'We combine Fiumi Connect’s B2B commercial intelligence with Prospekta B2B (prospektab2b.com) to research multiple sources and structure your target account list by country, industry, and company profile.',
    },
    benefits: {
      es: [
        'Segmentación precisa por país, sector económico, tamaño y cuentas estratégicas.',
        'Identificación de empresas activas y datos telefónicos centrales verificados.',
        'Filtros por cargo y seniority (C-Level, Directores, Gerentes, Jefaturas).',
        'Eliminación de registros obsoletos o duplicados desde el inicio.',
      ],
      en: [
        'Precise targeting by country, industry vertical, size, and strategic accounts.',
        'Identification of active organizations and verified corporate switchboards.',
        'Role and seniority filtering (C-Level, Directors, Managers, Department Heads).',
        'Eliminates stale or duplicate company entries from day one.',
      ],
    },
    highlights: {
      es: ['País & Sector', 'Filtros por Seniority', 'Cuentas objetivo ABM', 'Fuentes múltiples'],
      en: ['Country & Sector', 'Seniority Filters', 'ABM Target Accounts', 'Multi-source'],
    },
    fullRoute: '/b2b',
  },
  {
    id: 'confirmacion-tomadores',
    badge: { es: 'Paso 02 · Validación Humana', en: 'Step 02 · Live Validation' },
    icon: 'phone-call',
    title: {
      es: 'Confirmación telefónica de tomadores de decisión',
      en: 'Live Phone Confirmation of Decision-Makers',
    },
    shortDesc: {
      es: 'Gestionamos llamadas reales para confirmar nombre vigente del decisor o influenciador, cargo exacto y correo corporativo directo.',
      en: 'We place real verification calls to confirm the active decision-maker or influencer name, exact title, and direct corporate email.',
    },
    summary: {
      es: 'A diferencia de bases estáticas o raspadas sin vigencia, en Fiumi Connect validamos telefónicamente a los tomadores de decisión e influenciadores dentro de cada empresa objetivo, obteniendo nombre completo, cargo real actual y canal de contacto directo.',
      en: 'Unlike stale scraped lists, Fiumi Connect confirms decision-makers and influencers via live telephone outreach inside each target organization—capturing accurate names, current titles, and direct contact channels.',
    },
    benefits: {
      es: [
        'Confirmación en vivo de que el ejecutivo sigue activo en el cargo objetivo.',
        'Identificación tanto de tomadores de decisión como de influenciadores técnicos.',
        'Ahorro masivo de tiempo para SDRs y ejecutivos comerciales B2B.',
        'Mayor tasa de respuesta efectiva en llamadas y campañas outbound.',
      ],
      en: [
        'Live confirmation that the executive currently holds the target position.',
        'Captures both final decision-makers and key technical influencers.',
        'Saves B2B SDRs and account executives dozens of research hours.',
        'Significantly higher effective contact rate in outbound sales cadences.',
      ],
    },
    highlights: {
      es: ['Nombre confirmado', 'Cargo vigente', 'Influenciadores clave', 'Cero bases obsoletas'],
      en: ['Confirmed name', 'Current role', 'Key influencers', 'Zero stale lists'],
    },
    fullRoute: '/b2b',
  },
  {
    id: 'validacion-entrega-crm',
    badge: { es: 'Paso 03 · Entregabilidad', en: 'Step 03 · Deliverability' },
    icon: 'shield-check',
    title: {
      es: 'Validación técnica de correos y entrega CRM',
      en: 'Technical Email Validation & CRM Delivery',
    },
    shortDesc: {
      es: 'Validamos técnicamente cada correo corporativo para proteger tu dominio y entregamos la base lista con país, sector, empresa y contacto.',
      en: 'We technically verify every corporate email to protect your sender domain and deliver a clean dataset with country, sector, company, and contact.',
    },
    summary: {
      es: 'Cada correo electrónico corporativo pasa por validación técnica previa para minimizar rebotes y garantizar la entrega de tus comunicados. Recibes una base estructurada con país, sector, empresa, nombre, cargo, teléfono y correo corporativo verificado lista para CRM o secuencias comerciales.',
      en: 'Every corporate email undergoes technical verification to minimize hard bounces and protect domain reputation. You receive a clean structured file containing country, industry, company, full name, title, phone, and verified corporate email ready for CRM import.',
    },
    benefits: {
      es: [
        'Verificación técnica de correos corporativos antes de la entrega final.',
        'Protección de la reputación de tus dominios de envío y tasas de entrega >95%.',
        'Campos estructurados: País, Sector, Empresa, Nombre, Cargo, Teléfono y Email.',
        'Compatible con campañas de E-mail Masivo, Call Center Outbound y CRMs.',
      ],
      en: [
        'Technical validation of every corporate email prior to final delivery.',
        'Protects sender domain reputation with >95% verified deliverability.',
        'Structured schema: Country, Industry, Company, Name, Role, Phone, Email.',
        'Ready for Bulk Email, Outbound Call Center, and CRM workflows.',
      ],
    },
    highlights: {
      es: ['Correos verificados', 'Baja tasa de rebote', 'Formato CRM listo', 'Cumplimiento B2B'],
      en: ['Verified emails', 'Low bounce rate', 'CRM-ready format', 'B2B compliance'],
    },
    fullRoute: '/b2b',
  },
]

/**
 * Datos referenciales para el Mini-Dashboard interactivo de Prospekta B2B
 */
export const PROSPEKTA_DASHBOARD_REGIONS = [
  {
    id: 'latam',
    label: { es: 'Todos LATAM', en: 'All LATAM' },
    contactRate: 88,
    verifiedEmails: 96.4,
    catchAllEmails: 2.8,
    discardedEmails: 0.8,
    avgAccounts: '1,200+',
    seniority: [
      { label: { es: 'C-Level / Dirección', en: 'C-Level / VP / Directors' }, pct: 34 },
      { label: { es: 'Gerencias Comerciales & Mkt', en: 'Sales & Marketing Mgrs' }, pct: 29 },
      { label: { es: 'TI, Datos & Operaciones', en: 'IT, Data & Operations' }, pct: 22 },
      { label: { es: 'Compras, RRHH & Finanzas', en: 'Procurement, HR & Finance' }, pct: 15 },
    ],
    sectors: [
      { label: { es: 'Tecnología & Servicios B2B', en: 'Tech & B2B Services' }, pct: 31 },
      { label: { es: 'Salud & Clínicas', en: 'Healthcare & Clinics' }, pct: 24 },
      { label: { es: 'Industria & Logística', en: 'Industrial & Logistics' }, pct: 25 },
      { label: { es: 'Educación & Finanzas', en: 'Education & Finance' }, pct: 20 },
    ],
  },
  {
    id: 'colombia',
    label: { es: 'Colombia', en: 'Colombia' },
    contactRate: 91,
    verifiedEmails: 97.2,
    catchAllEmails: 2.1,
    discardedEmails: 0.7,
    avgAccounts: '650+',
    seniority: [
      { label: { es: 'C-Level / Dirección', en: 'C-Level / VP / Directors' }, pct: 38 },
      { label: { es: 'Gerencias Comerciales & Mkt', en: 'Sales & Marketing Mgrs' }, pct: 27 },
      { label: { es: 'TI, Datos & Operaciones', en: 'IT, Data & Operations' }, pct: 21 },
      { label: { es: 'Compras, RRHH & Finanzas', en: 'Procurement, HR & Finance' }, pct: 14 },
    ],
    sectors: [
      { label: { es: 'Salud & Clínicas', en: 'Healthcare & Clinics' }, pct: 29 },
      { label: { es: 'Tecnología & Servicios B2B', en: 'Tech & B2B Services' }, pct: 27 },
      { label: { es: 'Educación & Finanzas', en: 'Education & Finance' }, pct: 24 },
      { label: { es: 'Industria & Logística', en: 'Industrial & Logistics' }, pct: 20 },
    ],
  },
  {
    id: 'mexico',
    label: { es: 'México', en: 'Mexico' },
    contactRate: 86,
    verifiedEmails: 95.8,
    catchAllEmails: 3.3,
    discardedEmails: 0.9,
    avgAccounts: '420+',
    seniority: [
      { label: { es: 'C-Level / Dirección', en: 'C-Level / VP / Directors' }, pct: 31 },
      { label: { es: 'Gerencias Comerciales & Mkt', en: 'Sales & Marketing Mgrs' }, pct: 33 },
      { label: { es: 'TI, Datos & Operaciones', en: 'IT, Data & Operations' }, pct: 20 },
      { label: { es: 'Compras, RRHH & Finanzas', en: 'Procurement, HR & Finance' }, pct: 16 },
    ],
    sectors: [
      { label: { es: 'Industria & Logística', en: 'Industrial & Logistics' }, pct: 34 },
      { label: { es: 'Tecnología & Servicios B2B', en: 'Tech & B2B Services' }, pct: 30 },
      { label: { es: 'Salud & Clínicas', en: 'Healthcare & Clinics' }, pct: 19 },
      { label: { es: 'Educación & Finanzas', en: 'Education & Finance' }, pct: 17 },
    ],
  },
  {
    id: 'andina',
    label: { es: 'Chile / Perú', en: 'Chile / Peru' },
    contactRate: 87,
    verifiedEmails: 96.1,
    catchAllEmails: 3.0,
    discardedEmails: 0.9,
    avgAccounts: '350+',
    seniority: [
      { label: { es: 'C-Level / Dirección', en: 'C-Level / VP / Directors' }, pct: 32 },
      { label: { es: 'Gerencias Comerciales & Mkt', en: 'Sales & Marketing Mgrs' }, pct: 28 },
      { label: { es: 'TI, Datos & Operaciones', en: 'IT, Data & Operations' }, pct: 25 },
      { label: { es: 'Compras, RRHH & Finanzas', en: 'Procurement, HR & Finance' }, pct: 15 },
    ],
    sectors: [
      { label: { es: 'Tecnología & Servicios B2B', en: 'Tech & B2B Services' }, pct: 33 },
      { label: { es: 'Industria & Logística', en: 'Industrial & Logistics' }, pct: 27 },
      { label: { es: 'Educación & Finanzas', en: 'Education & Finance' }, pct: 22 },
      { label: { es: 'Salud & Clínicas', en: 'Healthcare & Clinics' }, pct: 18 },
    ],
  },
]
