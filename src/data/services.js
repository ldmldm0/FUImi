/**
 * Portafolio completo de Fiumi Connect (Servicios actuales + Soluciones de IA & CRM).
 * Cada servicio incluye vista previa para tarjeta y detalle técnico completo para el modal "Ver más".
 */
export const SERVICE_CATEGORIES = [
  { id: 'all', label: { es: 'Todas las soluciones', en: 'All solutions' } },
  { id: 'ai', label: { es: 'IA & Automatización', en: 'AI & Automation' } },
  { id: 'omnichannel', label: { es: 'Omnicanal & Voz', en: 'Omnichannel & Voice' } },
  { id: 'growth', label: { es: 'Crecimiento B2B & CRM', en: 'B2B Growth & CRM' } },
]

export const SERVICES = [
  {
    id: 'chat-multiagente',
    category: 'omnichannel',
    icon: 'messages',
    badge: { es: 'Omnicanalidad', en: 'Omnichannel' },
    title: {
      es: 'Chat Multiagente',
      en: 'Multi-Agent Chat',
    },
    shortDesc: {
      es: 'Centraliza conversaciones de WhatsApp oficial/convencional y canales digitales con distribución automática de carga y tablero de supervisor en tiempo real.',
      en: 'Centralize official/conventional WhatsApp and digital channels with automatic workload distribution and a real-time supervisor dashboard.',
    },
    previewBullets: {
      es: [
        'WhatsApp API oficial, convencional, web y redes sociales',
        'Distribución automática de chats entre asesores en línea',
        'Métricas por agente y monitoreo de supervisores en vivo',
      ],
      en: [
        'Official WhatsApp API, conventional WhatsApp, web & social channels',
        'Automatic chat load balancing across online advisors',
        'Per-agent KPIs and live supervisor monitoring',
      ],
    },
    fullOverview: {
      es: 'Nuestra plataforma Chat Multiagente unifica todos los canales escritos de tu organización en una sola bandeja corporativa. Evita la pérdida de conversaciones en celulares personales, conserva el historial completo de cada cliente y permite escalar tu atención comercial o de soporte con control total.',
      en: 'Our Multi-Agent Chat platform unifies every messaging channel in one corporate inbox. Eliminate lost conversations on personal phones, preserve complete client history, and scale sales or support operations with full governance.',
    },
    capabilities: {
      es: [
        {
          title: 'Centralización multicanal real',
          desc: 'Integra WhatsApp Business API oficial o convencional, chat web, Instagram, Facebook Messenger y correo en un único número y panel corporativo.',
        },
        {
          title: 'Enrutamiento y distribución de carga',
          desc: 'Asignación automática por disponibilidad, habilidades, departamento, prioridad o campaña para mantener tiempos de primera respuesta bajos.',
        },
        {
          title: 'Tablero de supervisor en tiempo real',
          desc: 'Supervisa conversaciones activas, tiempos de espera, SLAs, productividad por asesor, etiquetas de cierre y reportes exportables.',
        },
        {
          title: 'Continuidad con IA y CRM',
          desc: 'Conecta directamente con nuestros Agentes de IA 24/7 para transferencia con contexto y sincronización automática con tu CRM.',
        },
      ],
      en: [
        {
          title: 'True omnichannel centralization',
          desc: 'Connect official or conventional WhatsApp Business, web chat, Instagram, Facebook Messenger, and email into one unified corporate workspace.',
        },
        {
          title: 'Smart routing & load balancing',
          desc: 'Automatically assign conversations by availability, agent skills, department, priority, or campaign to keep first-response times consistently low.',
        },
        {
          title: 'Real-time supervisor dashboard',
          desc: 'Monitor active threads, queue wait times, SLA compliance, per-advisor productivity, resolution tags, and exportable operational reports.',
        },
        {
          title: 'Seamless AI & CRM handoff',
          desc: 'Pair natively with our 24/7 AI Agents for full-context transfers and automatic synchronization with your CRM.',
        },
      ],
    },
    specs: {
      es: ['WhatsApp API Oficial & Convencional', 'Multi-equipo y roles', 'Métricas en tiempo real', 'Historial auditable 100%'],
      en: ['Official & Conventional WhatsApp', 'Multi-team & roles', 'Real-time analytics', '100% auditable history'],
    },
    aiPrompt: {
      es: 'Quiero información técnica y precios de la plataforma de Chat Multiagente para WhatsApp y canales digitales.',
      en: 'I would like technical details and pricing for the Multi-Agent Chat platform for WhatsApp and digital channels.',
    },
  },
  {
    id: 'agentes-ia-chatbots',
    category: 'ai',
    icon: 'bot',
    badge: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    title: {
      es: 'Agentes de IA & Chatbots 24/7',
      en: '24/7 AI Agents & Chatbots',
    },
    shortDesc: {
      es: 'Automatización conversacional bilingüe (ES/EN) que califica prospectos, agenda citas automáticamente, consulta APIs y transfiere a humanos con contexto.',
      en: 'Bilingual (ES/EN) conversational AI that qualifies leads, books appointments automatically, queries APIs, and hands off smoothly to human advisors.',
    },
    previewBullets: {
      es: [
        'Atención inteligente 24/7 en Español e Inglés (ES/EN)',
        'Calificación de leads y agendamiento automático en calendario',
        'Integración con APIs, webhooks y transferencia fluida a asesores',
      ],
      en: [
        '24/7 intelligent bilingual service in Spanish and English (ES/EN)',
        'Automated lead qualification and calendar booking',
        'API & webhook integrations with seamless live-agent handoff',
      ],
    },
    fullOverview: {
      es: 'Diseñamos y entrenamos Agentes de Inteligencia Artificial conectados a la base de conocimiento real de tu empresa. Atienden preguntas frecuentes, explican productos o servicios, califican intención de compra, consultan disponibilidad en tiempo real y escalan los casos complejos a tu equipo humano en Chat Multiagente sin que el cliente repita información.',
      en: 'We design and train AI Agents grounded in your company’s real knowledge base. They answer FAQs, present products, qualify buying intent, check real-time availability, and escalate complex cases to your human team inside Multi-Agent Chat without forcing customers to repeat themselves.',
    },
    capabilities: {
      es: [
        {
          title: 'Comprensión natural bilingüe (ES/EN)',
          desc: 'Conversaciones fluidas, naturales y alineadas con el tono corporativo de tu marca en WhatsApp, sitio web y redes.',
        },
        {
          title: 'Calificación comercial y agendamiento',
          desc: 'Captura datos estructurados del prospecto, evalúa criterios de calificación y agenda reuniones o citas directamente en calendarios.',
        },
        {
          title: 'Integraciones con APIs y sistemas internos',
          desc: 'Consulta estado de pedidos, citas médicas, facturas, inventarios o CRMs mediante webhooks y APIs seguras en tiempo real.',
        },
        {
          title: 'Transferencia inteligente a humanos',
          desc: 'Detecta intención de compra alta o urgencia y transfiere la conversación con resumen ejecutivo al asesor disponible.',
        },
      ],
      en: [
        {
          title: 'Natural bilingual understanding (ES/EN)',
          desc: 'Fluid, accurate conversations aligned with your corporate voice across WhatsApp, website chat, and social channels.',
        },
        {
          title: 'Commercial qualification & scheduling',
          desc: 'Capture structured prospect data, score qualification criteria, and book meetings or appointments directly into team calendars.',
        },
        {
          title: 'Live API & backend integrations',
          desc: 'Look up order statuses, clinical slots, billing records, inventory, or CRM profiles through secure real-time webhooks and APIs.',
        },
        {
          title: 'Context-preserving human handoff',
          desc: 'Detect high purchase intent or urgency and transfer the thread with an executive summary straight to an available advisor.',
        },
      ],
    },
    specs: {
      es: ['Bilingüe ES / EN', 'Operación 24/7/365', 'Webhooks & REST APIs', 'Escalamiento con resumen'],
      en: ['Bilingual ES / EN', '24/7/365 Operation', 'Webhooks & REST APIs', 'Summary handoff'],
    },
    aiPrompt: {
      es: 'Cuéntame cómo funcionan los Agentes de IA y Chatbots 24/7 de Fiumi Connect y cómo se integran con WhatsApp y CRM.',
      en: 'Tell me how Fiumi Connect 24/7 AI Agents & Chatbots work and how they integrate with WhatsApp and our CRM.',
    },
  },
  {
    id: 'llamadas-ia-auditoria',
    category: 'ai',
    icon: 'audio',
    badge: { es: 'Voz IA + QA', en: 'Voice AI + QA' },
    title: {
      es: 'Llamadas con IA & Auditoría de Calidad con IA',
      en: 'AI Voice Calls & AI Call Quality Auditing',
    },
    shortDesc: {
      es: 'Agentes de voz automatizados para llamadas entrantes y salientes, más plataforma de análisis y auditoría de calidad de llamadas con IA.',
      en: 'Automated AI voice agents for inbound and outbound calls plus an AI-powered call quality auditing platform for script, sentiment, and KPI evaluation.',
    },
    previewBullets: {
      es: [
        'Agentes de voz con IA para confirmación, calificación y soporte',
        'Auditoría automática del 100% de las llamadas con IA',
        'Medición de cumplimiento de guion, sentimiento y KPIs críticos',
      ],
      en: [
        'AI voice agents for confirmations, qualification, and triage',
        'Automated AI quality auditing across 100% of recorded calls',
        'Script compliance, sentiment analysis, and operational KPI scoring',
      ],
    },
    fullOverview: {
      es: 'Combinamos dos capacidades de alto impacto en voz corporativa: Agentes de Voz con IA capaces de mantener conversaciones telefónicas naturales a gran escala, y nuestra plataforma de Auditoría de Calidad con IA que transcribe, analiza y califica automáticamente cada llamada de tu operación humana o automatizada.',
      en: 'We unite two high-impact voice capabilities: natural AI Voice Agents capable of handling high-volume phone conversations, and our AI Call Quality Auditing platform that automatically transcribes, scores, and audits every call across human or automated operations.',
    },
    capabilities: {
      es: [
        {
          title: 'Agentes de voz conversacionales',
          desc: 'Automatizan llamadas de confirmación de citas, recordatorios de pago, calificación inicial de leads, encuestas y atención fuera de horario.',
        },
        {
          title: 'Evaluación automática de calidad (QA con IA)',
          desc: 'Audita el 100% de las grabaciones en lugar de muestras manuales del 2%, detectando hallazgos accionables al instante.',
        },
        {
          title: 'Cumplimiento de guion y normativa',
          desc: 'Verifica saludos, habeas data, oferta comercial, manejo de objeciones y cierres según las matrices de calidad de tu empresa.',
        },
        {
          title: 'Análisis de sentimiento y tableros KPI',
          desc: 'Identifica fricciones recurrentes, motivos de llamada, tono del cliente y oportunidades de coaching por asesor o campaña.',
        },
      ],
      en: [
        {
          title: 'Conversational AI voice agents',
          desc: 'Automate appointment confirmations, payment reminders, initial lead qualification, telephone surveys, and after-hours triage.',
        },
        {
          title: 'Automated 100% call quality auditing',
          desc: 'Audit 100% of call recordings instead of tiny manual samples, surfacing actionable coaching insights immediately.',
        },
        {
          title: 'Script & compliance verification',
          desc: 'Verify greetings, regulatory disclosures, commercial pitch adherence, objection handling, and closing criteria against your QA rubric.',
        },
        {
          title: 'Sentiment intelligence & KPI dashboards',
          desc: 'Spot recurring friction points, call drivers, caller sentiment trends, and advisor coaching opportunities by campaign.',
        },
      ],
    },
    specs: {
      es: ['Voz IA Inbound/Outbound', 'Auditoría del 100% de llamadas', 'Scoring de guion & QA', 'Sentimiento y KPIs'],
      en: ['Inbound/Outbound Voice AI', '100% Call QA Auditing', 'Script & QA Scoring', 'Sentiment & KPIs'],
    },
    aiPrompt: {
      es: 'Quiero conocer más sobre Llamadas con IA y la plataforma de Auditoría de Calidad de llamadas con Inteligencia Artificial.',
      en: 'I want to learn more about AI Voice Calls and the AI Call Quality Auditing platform.',
    },
  },
  {
    id: 'prospekta-b2b',
    category: 'growth',
    icon: 'target',
    badge: { es: 'Inteligencia B2B', en: 'B2B Intelligence' },
    title: {
      es: 'Prospekta B2B & Inteligencia Comercial',
      en: 'Prospekta B2B & Commercial Intelligence',
    },
    shortDesc: {
      es: 'Construcción y validación de bases de datos de tomadores de decisión B2B: nombre, cargo exacto, empresa, teléfono y correo corporativo verificado.',
      en: 'Research and multi-step verification of B2B decision-maker databases: full name, exact role, company, direct phone, and verified corporate email.',
    },
    previewBullets: {
      es: [
        'Investigación digital por país, sector y tamaño de empresa',
        'Validación telefónica directa de tomadores de decisión e influenciadores',
        'Verificación técnica de correos corporativos para alta entregabilidad',
      ],
      en: [
        'Digital market research by country, industry, and company profile',
        'Live telephone confirmation of decision-makers and influencers',
        'Technical corporate email verification for high deliverability',
      ],
    },
    fullOverview: {
      es: 'En Fiumi Connect construimos bases de datos B2B a la medida para equipos comerciales que necesitan llegar directo a gerentes, directores y compradores clave. Combinamos investigación digital avanzada, confirmación telefónica humana y validación técnica de correos electrónicos corporativos.',
      en: 'Fiumi Connect builds bespoke B2B decision-maker databases for sales teams targeting executives, directors, and key buyers. We combine deep digital research, live human telephone confirmation, and technical corporate email validation.',
    },
    capabilities: {
      es: [
        {
          title: '1. Investigación digital segmentada',
          desc: 'Mapeamos empresas objetivo según país, sector económico, tamaño y criterios de tu perfil de cliente ideal (ICP).',
        },
        {
          title: '2. Confirmación telefónica de cargos',
          desc: 'Nuestro equipo valida mediante llamadas telefónicas el nombre exacto del tomador de decisión, su cargo actual y datos de contacto.',
        },
        {
          title: '3. Validación de correos corporativos',
          desc: 'Verificamos técnicamente cada correo electrónico corporativo para reducir rebotes y proteger la reputación de tus dominios.',
        },
        {
          title: '4. Entrega lista para CRM o campañas',
          desc: 'Base estructurada con país, sector, empresa, nombre, cargo, teléfono y correo verificado lista para prospección o agendamiento.',
        },
      ],
      en: [
        {
          title: '1. Targeted digital research',
          desc: 'We map target companies by country, industry vertical, size, and your exact Ideal Customer Profile (ICP).',
        },
        {
          title: '2. Live phone role confirmation',
          desc: 'Our specialists place verification calls to confirm the exact decision-maker name, current title, and direct contact details.',
        },
        {
          title: '3. Corporate email validation',
          desc: 'We technically verify each corporate email address to minimize bounce rates and protect your sender domain reputation.',
        },
        {
          title: '4. CRM-ready structured delivery',
          desc: 'Delivered with country, industry, company, contact name, job title, phone, and verified corporate email ready for outreach.',
        },
      ],
    },
    specs: {
      es: ['Segmentación ICP B2B', 'Validación telefónica real', 'Correos verificados', 'Formato listo para CRM'],
      en: ['B2B ICP Targeting', 'Live phone validation', 'Verified emails', 'CRM-ready format'],
    },
    aiPrompt: {
      es: 'Necesito cotizar una base de datos B2B de tomadores de decisión con Prospekta B2B.',
      en: 'I need a quote for a verified B2B decision-maker database with Prospekta B2B.',
    },
  },
  {
    id: 'crms-automatizaciones',
    category: 'growth',
    icon: 'workflow',
    badge: { es: 'Desarrollo & CRM', en: 'Custom CRM & Ops' },
    title: {
      es: 'CRMs Personalizados & Automatizaciones a la Medida',
      en: 'Custom CRMs & Tailored Automations',
    },
    shortDesc: {
      es: 'Desarrollo de CRMs propios, flujos automatizados con webhooks y WhatsApp API, y herramientas operativas construidas exactamente para tu proceso.',
      en: 'Custom-built CRMs, automated workflows with webhooks and WhatsApp API, and tailored operational tools built around your exact commercial process.',
    },
    previewBullets: {
      es: [
        'CRMs a la medida sin licencias rígidas ni funciones innecesarias',
        'Automatización con webhooks, WhatsApp API, n8n y conectores',
        'Paneles comerciales y operativos con trazabilidad de punta a punta',
      ],
      en: [
        'Bespoke CRMs without rigid per-seat bloat or workarounds',
        'Workflow automation via webhooks, WhatsApp API, and integrations',
        'End-to-end commercial and operational visibility dashboards',
      ],
    },
    fullOverview: {
      es: 'Cuando las herramientas genéricas no se adaptan a tu operación, desarrollamos CRMs propios y arquitecturas de automatización diseñadas alrededor de tus flujos reales. Conectamos formularios web, campañas de pauta, WhatsApp API, telefonía y ERP para eliminar el trabajo manual repetitivo.',
      en: 'When off-the-shelf tools fail to fit your business, we build bespoke CRMs and automation pipelines tailored to your real workflows. We connect web forms, ad campaigns, WhatsApp API, voice systems, and ERPs to eliminate manual bottlenecks.',
    },
    capabilities: {
      es: [
        {
          title: 'Desarrollo de CRMs corporativos a la medida',
          desc: 'Embudos comerciales, gestión de cartera, agendamiento, trazabilidad por asesor y permisos por rol diseñados según tu operación.',
        },
        {
          title: 'Orquestación de webhooks y APIs',
          desc: 'Sincronización instantánea entre pauta digital (Meta/Google), WhatsApp API, correo, calendario y tus sistemas internos.',
        },
        {
          title: 'Alertas y seguimientos automáticos',
          desc: 'Dispara recordatorios a asesores, mensajes automáticos por etapa del embudo y escalamientos cuando un lead no es atendido a tiempo.',
        },
        {
          title: 'Reportes ejecutivos automatizados',
          desc: 'Indicadores de conversión, origen de leads, tiempos de cierre y desempeño de campañas actualizados en tiempo real.',
        },
      ],
      en: [
        {
          title: 'Bespoke corporate CRM development',
          desc: 'Custom sales pipelines, account management, scheduling, advisor audit trails, and role-based permissions built for your workflow.',
        },
        {
          title: 'Webhook & API orchestration',
          desc: 'Instant synchronization between digital ads (Meta/Google), WhatsApp API, email, calendars, and internal enterprise systems.',
        },
        {
          title: 'Automated alerts & follow-ups',
          desc: 'Trigger advisor reminders, stage-based customer messages, and SLA escalations automatically when a lead needs attention.',
        },
        {
          title: 'Automated executive reporting',
          desc: 'Real-time conversion metrics, lead source attribution, cycle times, and campaign ROI without manual spreadsheet work.',
        },
      ],
    },
    specs: {
      es: ['CRM 100% a la medida', 'Webhooks & WhatsApp API', 'Integración ERP/Pauta', 'Cero trabajo manual repetitivo'],
      en: ['100% Bespoke CRM', 'Webhooks & WhatsApp API', 'ERP & Ad Integrations', 'Zero manual busywork'],
    },
    aiPrompt: {
      es: 'Quiero consultar sobre desarrollo de un CRM personalizado y automatizaciones con WhatsApp API y webhooks.',
      en: 'I want to ask about building a custom CRM and workflow automations with WhatsApp API and webhooks.',
    },
  },
  {
    id: 'call-center',
    category: 'omnichannel',
    icon: 'headset',
    badge: { es: 'BPO Telefónico', en: 'Voice BPO' },
    title: {
      es: 'Call Center Inbound & Outbound',
      en: 'Inbound & Outbound Call Center',
    },
    shortDesc: {
      es: 'Operación telefónica especializada con asesores entrenados en servicio al cliente, citas médicas, calificación de leads, ventas, eventos y encuestas.',
      en: 'Specialized voice BPO operations with trained advisors for customer service, medical scheduling, lead qualification, sales, events, and phone surveys.',
    },
    previewBullets: {
      es: [
        'Inbound: Servicio al cliente y agendamiento de citas médicas',
        'Outbound: Calificación de leads, agendamiento comercial y ventas',
        'Actualización de bases de datos, encuestas y convocatoria a eventos',
      ],
      en: [
        'Inbound: Customer support & medical appointment scheduling',
        'Outbound: Lead qualification, B2B appointment setting & sales',
        'Database updates, telephone surveys & event attendance outreach',
      ],
    },
    fullOverview: {
      es: 'En Fiumi Connect operamos campañas Inbound (llamadas de entrada) y Outbound (llamadas de salida) con equipos especializados, guiones estructurados, supervisión continua y reportes claros para que tu operación escale sin sobredimensionar costos fijos.',
      en: 'Fiumi Connect operates Inbound and Outbound telephone campaigns with specialized teams, structured scripts, continuous supervision, and clear performance dashboards so you can scale smoothly without inflating fixed overhead.',
    },
    capabilities: {
      es: [
        {
          title: 'Servicio al cliente',
          desc: 'Contestamos llamadas en tu nombre para atender peticiones, resolver dudas y gestionar solicitudes de soporte con estándar corporativo.',
        },
        {
          title: 'Agendamiento de citas médicas',
          desc: 'Asesores con amplia experiencia en clínicas e instituciones de salud para asignación, reprogramación y confirmación de citas.',
        },
        {
          title: 'Actualización de bases de datos & Encuestas telefónicas',
          desc: 'Actualizamos contactos clave B2B/B2C y realizamos encuestas telefónicas entregando información consolidada y resultados gráficos.',
        },
        {
          title: 'Calificación de leads, eventos y gestión de ventas',
          desc: 'Calificamos leads de Google/Facebook/web, convocamos eventos (llamada + SMS + audio), agendamos citas comerciales y apoyamos ventas.',
        },
      ],
      en: [
        {
          title: 'Customer service (Inbound)',
          desc: 'We answer calls in your brand’s name to handle requests, resolve questions, and process support tickets with corporate rigor.',
        },
        {
          title: 'Medical appointment scheduling',
          desc: 'Advisors experienced across healthcare clinics and medical centers managing patient booking, rescheduling, and reminders.',
        },
        {
          title: 'Database updates & telephone surveys',
          desc: 'We enrich and validate key contacts and execute structured phone surveys with consolidated executive visual reporting.',
        },
        {
          title: 'Lead qualification, events & sales support',
          desc: 'Qualify Google/Meta/web leads, drive event attendance (calls + SMS + voice drops), book commercial meetings, and support direct sales.',
        },
      ],
    },
    specs: {
      es: ['Inbound & Outbound', 'Sector Salud & Corporativo', 'Citas comerciales & Ventas', 'Reportes con resultados gráficos'],
      en: ['Inbound & Outbound', 'Healthcare & Enterprise', 'Commercial Booking & Sales', 'Visual executive reports'],
    },
    aiPrompt: {
      es: 'Quiero cotizar el servicio de Call Center Inbound y Outbound de Fiumi Connect.',
      en: 'I would like a quote for Fiumi Connect Inbound & Outbound Call Center services.',
    },
  },
  {
    id: 'mensajeria-masiva',
    category: 'omnichannel',
    icon: 'megaphone',
    badge: { es: 'Alcance Masivo', en: 'Mass Outreach' },
    title: {
      es: 'Mensajería Masiva',
      en: 'Enterprise Bulk Messaging',
    },
    shortDesc: {
      es: 'Plataforma de alto alcance para envíos inmediatos o programados de SMS masivos, Audios Masivos automatizados y E-mail Masivo con diseño HTML.',
      en: 'High-deliverability platform for immediate or scheduled Bulk SMS, automated Voice Drops, and Bulk HTML Email campaigns.',
    },
    previewBullets: {
      es: [
        'SMS masivos inmediatos o programados a celulares 24/7',
        'Audios Masivos automatizados con mensaje claro y directo',
        'E-mail Masivo en segundos con soporte de diseño HTML incluido',
      ],
      en: [
        'Immediate or scheduled Bulk SMS delivery to mobile phones 24/7',
        'Automated Mass Voice Drops to deliver timely spoken reminders',
        'High-speed Bulk HTML Email with custom HTML design support',
      ],
    },
    fullOverview: {
      es: 'Comunica recordatorios críticos, campañas comerciales, avisos transaccionales o convocatorias a miles de clientes en segundos. Combinamos SMS, Audios Masivos y E-mail HTML con programación flexible y métricas claras de entrega.',
      en: 'Deliver critical reminders, commercial announcements, transactional notices, or event invitations to thousands of recipients in seconds. Combine SMS, Automated Voice Drops, and HTML Email with flexible scheduling and clear delivery metrics.',
    },
    capabilities: {
      es: [
        {
          title: 'SMS Masivos inmediatos o programados',
          desc: 'Envía mensajes SMS directamente a los celulares de tus clientes a cualquier hora y día de la semana con alta tasa de apertura.',
        },
        {
          title: 'Audios Masivos automatizados',
          desc: 'Generación programada de llamadas automatizadas masivas para conectar eficientemente y dejar el mensaje exacto en segundos.',
        },
        {
          title: 'E-mail Masivo con diseño HTML',
          desc: 'Enviamos en segundos comunicados corporativos a correos electrónicos. Si no cuentas con plantilla HTML, nuestro equipo la diseña.',
        },
        {
          title: 'Campañas coordinadas multicanal',
          desc: 'Integra recordatorios automáticos con campañas de Call Center, eventos presenciales/virtuales o flujos de cartera y fidelización.',
        },
      ],
      en: [
        {
          title: 'Immediate or scheduled Bulk SMS',
          desc: 'Deliver SMS notifications directly to customer mobile phones on any day or schedule with high open rates.',
        },
        {
          title: 'Automated Mass Voice Drops',
          desc: 'Schedule automated outbound voice messages to efficiently reach large lists with clear, consistent audio announcements.',
        },
        {
          title: 'Bulk HTML Email with design support',
          desc: 'Send corporate email campaigns in seconds. If you do not have an HTML template ready, our team designs it for you.',
        },
        {
          title: 'Coordinated multichannel campaigns',
          desc: 'Combine automated reminders with Call Center outreach, virtual/in-person events, renewals, and customer retention programs.',
        },
      ],
    },
    specs: {
      es: ['SMS inmediato/programado', 'Audios Masivos', 'E-mail Masivo + Diseño HTML', 'Reportes de entrega'],
      en: ['Instant/Scheduled SMS', 'Automated Voice Drops', 'Bulk Email + HTML Design', 'Delivery analytics'],
    },
    aiPrompt: {
      es: 'Quiero información sobre envíos de SMS masivos, Audios Masivos y E-mail Masivo HTML.',
      en: 'I would like information on Bulk SMS, Automated Voice Drops, and Bulk HTML Email.',
    },
  },
]
