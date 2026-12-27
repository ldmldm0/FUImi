/**
 * Portafolio completo de Fiumi Connect (Servicios actuales + Soluciones de IA & CRM).
 * Lenguaje 100% comercial orientado a resultados B2B, sin jerga técnica interna.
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
    badge: { es: 'Plataforma Multiagente', en: 'Multi-Agent Platform' },
    title: {
      es: 'Plataforma Multiagente & WhatsApp',
      en: 'Multi-Agent & WhatsApp Platform',
    },
    shortDesc: {
      es: 'Centraliza WhatsApp oficial o convencional y canales digitales en una sola plataforma multiagente con distribución automática de carga y supervisión en vivo.',
      en: 'Centralize official or conventional WhatsApp and digital channels in one multi-agent platform with automatic load balancing and live supervision.',
    },
    previewBullets: {
      es: [
        'Plataforma Multiagente para WhatsApp, Instagram, Facebook y chat web',
        'Distribución automática de conversaciones entre asesores en línea',
        'Métricas por agente y tablero de supervisor en tiempo real',
      ],
      en: [
        'Multi-Agent platform for WhatsApp, Instagram, Facebook & web chat',
        'Automatic chat load balancing across online advisors',
        'Per-agent KPIs and live supervisor monitoring',
      ],
    },
    fullOverview: {
      es: 'Nuestra Plataforma Multiagente para WhatsApp y canales digitales unifica toda la comunicación escrita de tu empresa en una sola bandeja corporativa. Evita la pérdida de conversaciones en celulares personales, conserva el historial completo de cada cliente y permite escalar tu atención comercial o de soporte con control total.',
      en: 'Our Multi-Agent WhatsApp and digital channels platform unifies every messaging touchpoint in one corporate workspace. Eliminate lost chats on personal phones, preserve full client history, and scale sales or support with complete visibility.',
    },
    capabilities: {
      es: [
        {
          title: 'Plataforma omnicanal integrada',
          desc: 'Conecta WhatsApp oficial o convencional, chat web, Instagram y Facebook Messenger en un único panel corporativo.',
        },
        {
          title: 'Enrutamiento y distribución de carga',
          desc: 'Asignación automática por disponibilidad, habilidades, departamento, prioridad o campaña para mantener tiempos de respuesta bajos.',
        },
        {
          title: 'Tablero de supervisor en tiempo real',
          desc: 'Supervisa conversaciones activas, tiempos de espera, SLAs, productividad por asesor, etiquetas de cierre y reportes exportables.',
        },
        {
          title: 'Continuidad con Agentes de IA y CRM',
          desc: 'Conecta directamente con nuestros agentes de IA a la medida para transferencia con contexto y sincronización en tiempo real con tu CRM.',
        },
      ],
      en: [
        {
          title: 'Integrated omnichannel platform',
          desc: 'Connect official or conventional WhatsApp, web chat, Instagram, and Facebook Messenger in one unified corporate workspace.',
        },
        {
          title: 'Smart routing & load balancing',
          desc: 'Automatically assign conversations by availability, advisor skills, department, priority, or campaign to keep response times low.',
        },
        {
          title: 'Real-time supervisor dashboard',
          desc: 'Monitor active threads, queue wait times, SLA compliance, per-advisor productivity, closing tags, and exportable reports.',
        },
        {
          title: 'Seamless AI & CRM handoff',
          desc: 'Pair natively with our custom AI Agents for context-rich transfers and real-time CRM synchronization.',
        },
      ],
    },
    specs: {
      es: ['WhatsApp Oficial & Convencional', 'Multi-equipo y roles', 'Métricas en tiempo real', 'Historial auditable 100%'],
      en: ['Official & Conventional WhatsApp', 'Multi-team & roles', 'Real-time analytics', '100% auditable history'],
    },
    aiPrompt: {
      es: 'Quiero información sobre la Plataforma Multiagente para WhatsApp y canales digitales.',
      en: 'I would like details about the Multi-Agent Platform for WhatsApp and digital channels.',
    },
  },
  {
    id: 'agentes-ia-chatbots',
    category: 'ai',
    icon: 'bot',
    badge: { es: 'Agentes de IA a Medida', en: 'Custom AI Agents' },
    title: {
      es: 'Construcción de Agentes de IA & Chatbots 24/7',
      en: 'Custom AI Agents & 24/7 Chatbots',
    },
    shortDesc: {
      es: 'Construimos agentes de IA a la medida bilingües (ES/EN) que atienden 24/7, califican prospectos, agendan citas y ejecutan automatizaciones en tus procesos.',
      en: 'We build bespoke bilingual (ES/EN) AI Agents that serve 24/7, qualify leads, book appointments, and automate business workflows.',
    },
    previewBullets: {
      es: [
        'Construcción de agentes de IA a la medida entrenados con tu negocio',
        'Calificación de leads y agendamiento automático en calendario 24/7',
        'Sincronización en tiempo real con tus sistemas y paso a asesores humanos',
      ],
      en: [
        'Bespoke AI Agents trained on your exact business processes and catalog',
        'Automated lead qualification and 24/7 calendar appointment booking',
        'Real-time synchronization with your systems and live human handoff',
      ],
    },
    fullOverview: {
      es: 'Diseñamos y construimos Agentes de Inteligencia Artificial a la medida conectados a la información real de tu compañía. Atienden preguntas frecuentes, explican productos o servicios, califican intención de compra, consultan disponibilidad en tiempo real y transfieren los casos complejos a tu equipo humano sin que el cliente repita datos.',
      en: 'We design and build custom AI Agents grounded in your company’s real operational data. They answer FAQs, explain offerings, qualify purchase intent, check live availability, and transfer complex cases to your human team with full conversation context.',
    },
    capabilities: {
      es: [
        {
          title: 'Agentes de IA diseñados a la medida (ES/EN)',
          desc: 'Conversaciones fluidas, naturales y alineadas con el tono corporativo de tu marca en WhatsApp, sitio web y canales digitales.',
        },
        {
          title: 'Calificación comercial y agendamiento',
          desc: 'Captura datos estructurados del prospecto, evalúa criterios de calificación y agenda reuniones o citas médicas automáticamente.',
        },
        {
          title: 'Conexión directa con tus sistemas',
          desc: 'Consulta estado de pedidos, citas, cartera, inventarios o CRM con sincronización en tiempo real y flujos automatizados a medida.',
        },
        {
          title: 'Transferencia inteligente a humanos',
          desc: 'Detecta intención de compra alta o urgencia y transfiere la conversación con resumen ejecutivo al asesor disponible.',
        },
      ],
      en: [
        {
          title: 'Tailor-made bilingual AI Agents (ES/EN)',
          desc: 'Natural, accurate conversations aligned with your corporate voice across WhatsApp, website chat, and social channels.',
        },
        {
          title: 'Commercial qualification & scheduling',
          desc: 'Capture structured prospect data, score qualification criteria, and book sales or clinical appointments directly.',
        },
        {
          title: 'Direct connection to your business tools',
          desc: 'Look up order status, clinical slots, billing records, inventory, or CRM profiles with real-time synchronization.',
        },
        {
          title: 'Context-preserving human handoff',
          desc: 'Detect high purchase intent or urgency and transfer the thread with an executive summary straight to an advisor.',
        },
      ],
    },
    specs: {
      es: ['Agentes IA a la medida', 'Operación 24/7/365', 'Sincronización en vivo', 'Escalamiento con resumen'],
      en: ['Bespoke AI Agents', '24/7/365 Operation', 'Real-time sync', 'Summary handoff'],
    },
    aiPrompt: {
      es: 'Cuéntame cómo construyen Agentes de IA a la medida y Chatbots 24/7 para empresas.',
      en: 'Tell me how Fiumi Connect builds custom AI Agents and 24/7 Chatbots for businesses.',
    },
  },
  {
    id: 'llamadas-ia-auditoria',
    category: 'ai',
    icon: 'audio',
    badge: { es: 'Voz IA + Calidad IA', en: 'Voice AI + AI QA' },
    title: {
      es: 'Llamadas con IA & Análisis de Calidad con IA',
      en: 'AI Voice Calls & AI Call Quality Analysis',
    },
    shortDesc: {
      es: 'Agentes de voz automatizados para llamadas entrantes y salientes, más análisis de calidad de llamadas con IA evaluando el 100% de tu operación.',
      en: 'Automated AI voice agents for inbound and outbound calls plus AI call quality analysis auditing 100% of your voice operation.',
    },
    previewBullets: {
      es: [
        'Análisis de calidad de llamadas con IA sobre el 100% de grabaciones',
        'Agentes de voz con IA para confirmación, calificación y soporte 24/7',
        'Evaluación automática de cumplimiento de guion, sentimiento y KPIs',
      ],
      en: [
        'AI call quality analysis covering 100% of recorded calls automatically',
        'AI voice agents for confirmations, qualification, and 24/7 support',
        'Automated script compliance, caller sentiment, and KPI scoring',
      ],
    },
    fullOverview: {
      es: 'Combinamos dos capacidades de alto impacto en voz corporativa: Agentes de Voz con IA capaces de sostener conversaciones telefónicas naturales a gran escala, y nuestra plataforma de Análisis de Calidad de Llamadas con IA que evalúa automáticamente cada llamada de tu operación humana o automatizada.',
      en: 'We unite two high-impact voice capabilities: natural AI Voice Agents handling high-volume phone conversations, and our AI Call Quality Analysis platform automatically scoring every call across human or automated operations.',
    },
    capabilities: {
      es: [
        {
          title: 'Análisis de calidad de llamadas con IA (100%)',
          desc: 'Evalúa el 100% de las grabaciones en lugar de muestras manuales mínimas, detectando hallazgos y oportunidades de coaching al instante.',
        },
        {
          title: 'Agentes de voz conversacionales 24/7',
          desc: 'Automatizan confirmación de citas, recordatorios de pago, precalificación de leads, encuestas y soporte entrante.',
        },
        {
          title: 'Cumplimiento de guion y protocolos',
          desc: 'Verifica saludos, avisos legales, oferta comercial, manejo de objeciones y cierres según las matrices de calidad de tu empresa.',
        },
        {
          title: 'Análisis de sentimiento y tableros KPI',
          desc: 'Identifica fricciones recurrentes, motivos de llamada, tono emocional del cliente y desempeño por asesor o campaña.',
        },
      ],
      en: [
        {
          title: '100% AI call quality analysis',
          desc: 'Evaluate 100% of call recordings instead of tiny manual samples, surfacing actionable coaching insights immediately.',
        },
        {
          title: '24/7 conversational AI voice agents',
          desc: 'Automate appointment confirmations, payment alerts, lead qualification, surveys, and inbound support.',
        },
        {
          title: 'Script & compliance verification',
          desc: 'Verify greetings, disclosures, commercial pitch adherence, objection handling, and closing quality against your rubric.',
        },
        {
          title: 'Sentiment intelligence & KPI dashboards',
          desc: 'Spot recurring friction drivers, caller sentiment trends, and coaching opportunities by advisor or campaign.',
        },
      ],
    },
    specs: {
      es: ['Análisis de Calidad con IA', '100% de llamadas auditadas', 'Voz IA Inbound/Outbound', 'Sentimiento y guion'],
      en: ['AI Call Quality Analysis', '100% Calls Audited', 'Inbound/Outbound Voice AI', 'Sentiment & Script'],
    },
    aiPrompt: {
      es: 'Quiero conocer más sobre Llamadas con IA y el Análisis de Calidad de llamadas con Inteligencia Artificial.',
      en: 'I want to learn more about AI Voice Calls and AI Call Quality Analysis.',
    },
  },
  {
    id: 'prospekta-b2b',
    category: 'growth',
    icon: 'target',
    badge: { es: 'Leads B2B con IA', en: 'AI B2B Lead Gen' },
    title: {
      es: 'Prospekta B2B · Generación de Contactos con IA',
      en: 'Prospekta B2B · AI Contact & Lead Generation',
    },
    shortDesc: {
      es: 'Generación de contactos y leads B2B con IA + validación humana: tomadores de decisión verificados con nombre, cargo, empresa, teléfono y correo corporativo.',
      en: 'AI-powered B2B contact and lead generation paired with human verification: confirmed decision-makers with role, company, phone, and corporate email.',
    },
    previewBullets: {
      es: [
        'Generación de contactos y leads B2B impulsada con Inteligencia Artificial',
        'Validación telefónica directa de tomadores de decisión y cargos clave',
        'Verificación técnica de correos corporativos lista para vender',
      ],
      en: [
        'AI-driven B2B contact discovery and target account research',
        'Live telephone confirmation of decision-makers and key roles',
        'Verified corporate emails ready for immediate commercial outreach',
      ],
    },
    fullOverview: {
      es: 'Potenciamos nuestra experiencia en inteligencia comercial con Prospekta B2B para generar contactos y leads de tomadores de decisión mediante IA, investigación digital multicanal, confirmación telefónica directa y verificación de correos corporativos.',
      en: 'We power commercial intelligence with Prospekta B2B to generate decision-maker contacts and leads combining AI research, multi-source discovery, live phone confirmation, and corporate email validation.',
    },
    capabilities: {
      es: [
        {
          title: '1. Generación de cuentas y leads con IA',
          desc: 'Identificamos empresas objetivo según país, sector, tamaño y filtros precisos de cargo y seniority (ICP).',
        },
        {
          title: '2. Confirmación telefónica de cargos',
          desc: 'Validamos mediante llamadas reales el nombre exacto del tomador de decisión, su cargo actual y datos de contacto.',
        },
        {
          title: '3. Verificación de correos corporativos',
          desc: 'Validamos cada correo corporativo antes de la entrega para minimizar rebotes y proteger tus campañas.',
        },
        {
          title: '4. Entrega lista para tu equipo comercial',
          desc: 'Base estructurada con país, sector, empresa, nombre, cargo, teléfono y correo verificado lista para CRM o prospección.',
        },
      ],
      en: [
        {
          title: '1. AI account & lead discovery',
          desc: 'Map target companies by country, industry, size, and exact role/seniority criteria.',
        },
        {
          title: '2. Live phone role confirmation',
          desc: 'Verify the active decision-maker name, current title, and direct contact details via live calls.',
        },
        {
          title: '3. Corporate email verification',
          desc: 'Validate every corporate email prior to delivery to protect domain reputation and maximize deliverability.',
        },
        {
          title: '4. Sales-ready structured delivery',
          desc: 'Delivered with country, industry, company, name, role, phone, and verified corporate email ready for outreach.',
        },
      ],
    },
    specs: {
      es: ['Generación de leads con IA', 'Validación telefónica real', 'Correos verificados', 'Formato listo para CRM'],
      en: ['AI Lead Generation', 'Live phone validation', 'Verified emails', 'CRM-ready format'],
    },
    aiPrompt: {
      es: 'Quiero información sobre generación de contactos y leads B2B con IA mediante Prospekta B2B.',
      en: 'I want information about AI B2B lead and contact generation with Prospekta B2B.',
    },
  },
  {
    id: 'crms-automatizaciones',
    category: 'growth',
    icon: 'workflow',
    badge: { es: 'CRM & Automatizaciones', en: 'CRM & Automations' },
    title: {
      es: 'CRMs Personalizados & Automatizaciones de Procesos',
      en: 'Custom CRMs & Process Automations',
    },
    shortDesc: {
      es: 'Desarrollo de CRMs a la medida con simuladores por industria y automatizaciones de distintos procesos comerciales y operativos conectados en tiempo real.',
      en: 'Tailored CRMs designed around your industry plus end-to-end commercial and operational process automations synced in real time.',
    },
    previewBullets: {
      es: [
        'CRMs propios diseñados a la medida para clínicas, servicios y empresas B2B',
        'Automatizaciones de distintos procesos comerciales, de citas y seguimiento',
        'Conexión directa con canales digitales, agendas y reportes en tiempo real',
      ],
      en: [
        'Bespoke CRMs tailored to clinics, service businesses, and B2B teams',
        'Custom process automations for sales, scheduling, and follow-ups',
        'Direct connection with digital channels, calendars, and live analytics',
      ],
    },
    fullOverview: {
      es: 'Cuando las herramientas genéricas no encajan con tu operación, construimos CRMs propios y automatizaciones de distintos procesos diseñadas alrededor de tus flujos reales. Conectamos formularios, pauta digital, WhatsApp, telefonía y agendas en una sola interfaz sin trabajo manual repetitivo.',
      en: 'When generic software falls short, we build bespoke CRMs and tailored process automations around your real workflows—uniting forms, ads, WhatsApp, calls, and calendars into one streamlined workspace.',
    },
    capabilities: {
      es: [
        {
          title: 'CRMs personalizados por industria',
          desc: 'Gestión de contactos y socios, etiquetas, métricas de llamadas y configuración del asistente adaptados a tu operación.',
        },
        {
          title: 'Automatizaciones de distintos procesos',
          desc: 'Flujos automatizados a medida entre pauta digital, WhatsApp, correo, calendarios y sistemas internos con sincronización en tiempo real.',
        },
        {
          title: 'Alertas y seguimientos automáticos',
          desc: 'Dispara recordatorios a asesores, confirmaciones a clientes y escalamientos oportunos sin depender de tareas manuales.',
        },
        {
          title: 'Tableros ejecutivos en vivo',
          desc: 'Indicadores de llamadas, conversión, origen de leads y productividad actualizados automáticamente.',
        },
      ],
      en: [
        {
          title: 'Industry-tailored custom CRMs',
          desc: 'Contact & partner management, custom tags, call analytics, and assistant Q&A tailored to your business model.',
        },
        {
          title: 'End-to-end process automation',
          desc: 'Custom automated flows connecting digital ads, WhatsApp, email, calendars, and internal systems in real time.',
        },
        {
          title: 'Automated alerts & follow-ups',
          desc: 'Trigger advisor reminders, customer confirmations, and timely escalations without manual spreadsheet work.',
        },
        {
          title: 'Live executive dashboards',
          desc: 'Real-time call volume, conversion, source attribution, and team productivity dashboards.',
        },
      ],
    },
    specs: {
      es: ['CRM 100% a la medida', 'Automatizaciones de procesos', 'Canales integrados', 'Sincronización en vivo'],
      en: ['100% Custom CRM', 'Process Automations', 'Unified Channels', 'Real-time Sync'],
    },
    aiPrompt: {
      es: 'Quiero consultar sobre CRMs personalizados y automatizaciones de procesos para mi empresa.',
      en: 'I want to inquire about custom CRMs and business process automations for my company.',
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
      es: 'En Fiumi Connect operamos campañas Inbound (llamadas de entrada) y Outbound (llamadas de salida) con equipos especializados, indicadores por campaña, supervisión continua y grabación del 100% de las llamadas.',
      en: 'Fiumi Connect operates Inbound and Outbound telephone campaigns with specialized teams, campaign-tailored KPIs, continuous supervision, and 100% call recording.',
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
          desc: 'Calificamos leads de pauta y web, convocamos eventos (llamada + SMS + audio), agendamos citas comerciales y apoyamos ventas.',
        },
      ],
      en: [
        {
          title: 'Customer service (Inbound)',
          desc: 'We answer calls in your brand’s name to handle requests, resolve questions, and process support tickets.',
        },
        {
          title: 'Medical appointment scheduling',
          desc: 'Advisors experienced across clinics and medical centers managing patient booking, rescheduling, and reminders.',
        },
        {
          title: 'Database updates & telephone surveys',
          desc: 'We enrich key contacts and execute structured phone surveys with consolidated executive visual reporting.',
        },
        {
          title: 'Lead qualification, events & sales support',
          desc: 'Qualify digital leads, boost event attendance (calls + SMS + voice drops), book commercial meetings, and drive sales.',
        },
      ],
    },
    specs: {
      es: ['Inbound & Outbound', 'Grabación 100% llamadas', 'Indicadores por campaña', 'Supervisión en vivo'],
      en: ['Inbound & Outbound', '100% Call Recording', 'Campaign KPIs', 'Live Supervision'],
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
    badge: { es: 'Envíos Masivos', en: 'Mass Outreach' },
    title: {
      es: 'Plataforma de Envío Masivo de E-mails, SMS & Audios',
      en: 'Bulk Email Platform, SMS & Automated Voice Drops',
    },
    shortDesc: {
      es: 'Plataforma de envío masivo de e-mails con diseño HTML y analítica, SMS masivos doble vía con link a WhatsApp/web y Audios Masivos automatizados.',
      en: 'Enterprise bulk email platform with HTML design and analytics, two-way bulk SMS with WhatsApp/web links, and automated mass voice drops.',
    },
    previewBullets: {
      es: [
        'Plataforma de envío masivo de e-mails con reportes de aperturas y clics',
        'SMS masivos doble vía (160 a 640 caracteres) con vínculo a WhatsApp o web',
        'Audios Masivos automatizados a fijos y celulares con reporte de escucha',
      ],
      en: [
        'Bulk email platform with open, click-ranking, and geo analytics',
        'Two-way bulk SMS (160–640 chars) with direct WhatsApp or web links',
        'Automated mass voice drops to landlines and mobiles with listen reports',
      ],
    },
    fullOverview: {
      es: 'Comunica recordatorios críticos, campañas comerciales, avisos transaccionales o convocatorias a miles de clientes en segundos mediante nuestra plataforma de envío masivo de e-mails (gestionada o autogestionable), SMS doble vía y Audios Masivos.',
      en: 'Deliver critical reminders, commercial announcements, transactional notices, or event invitations to thousands of recipients in seconds using our bulk email platform (managed or self-service), two-way SMS, and automated voice drops.',
    },
    capabilities: {
      es: [
        {
          title: 'Plataforma de envío masivo de e-mails HTML',
          desc: 'Enviamos en segundos comunicados corporativos con apoyo de diseño HTML, ranking de clics, aperturas y geolocalización (gestionado o con acceso a plataforma).',
        },
        {
          title: 'SMS Masivos doble vía con enlaces',
          desc: 'Envíos inmediatos o programados de 160 hasta 640 caracteres, reporte de respuestas y enlace directo a tu web o WhatsApp.',
        },
        {
          title: 'Audios Masivos automatizados',
          desc: 'Llamadas automatizadas a cientos de destinatarios por minuto a fijos y celulares con reporte de contestación y tiempo al aire.',
        },
        {
          title: 'Campañas coordinadas multicanal',
          desc: 'Combina e-mail masivo, SMS y audios con Call Center, eventos o flujos de cartera para maximizar efectividad.',
        },
      ],
      en: [
        {
          title: 'Enterprise Bulk HTML Email Platform',
          desc: 'Send corporate campaigns in seconds with optional HTML design, open tracking, link click rankings, and geo analytics.',
        },
        {
          title: 'Two-Way Bulk SMS with Direct Links',
          desc: 'Instant or scheduled delivery (160 to 640 chars) with reply reporting and links to your website or WhatsApp.',
        },
        {
          title: 'Automated Mass Voice Drops',
          desc: 'Reach hundreds of landlines and mobile numbers per minute with answered-call and listen-duration analytics.',
        },
        {
          title: 'Coordinated multichannel campaigns',
          desc: 'Combine bulk email, SMS, and voice drops with Call Center outreach, events, or retention programs.',
        },
      ],
    },
    specs: {
      es: ['Plataforma E-mail Masivo', 'SMS Doble Vía + Links', 'Audios Masivos', 'Reportes de actividad'],
      en: ['Bulk Email Platform', 'Two-Way SMS + Links', 'Mass Voice Drops', 'Activity Analytics'],
    },
    aiPrompt: {
      es: 'Quiero información sobre la plataforma de envío masivo de e-mails, SMS doble vía y Audios Masivos.',
      en: 'I would like information on your bulk email platform, two-way SMS, and automated mass voice drops.',
    },
  },
]
