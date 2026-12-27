/**
 * Los 5 tipos de Chatbots de Fiumi Connect (FASE 1), basados en el contenido real
 * de Chatbot – Fiumi Connect y potenciados con arquitectura bilingüe ES/EN.
 */
export const CHATBOT_TYPES = [
  {
    id: 'chatbot-menu',
    icon: 'list-tree',
    integrationType: {
      es: 'No requiere integración',
      en: 'No integration required',
    },
    availability: '24/7',
    title: {
      es: 'Chatbot Menú',
      en: 'Menu Chatbot',
    },
    shortDesc: {
      es: 'Menú de respuesta automática con disponibilidad 7×24 sin necesidad de integración. Ideal para tickets, catálogo, información académica y preguntas frecuentes.',
      en: '24/7 automated response menu with zero integration required. Ideal for tickets, product/service info, academic inquiries, and FAQs.',
    },
    summary: {
      es: 'Menú de respuesta automática con disponibilidad 7×24 que no requiere integración con sistemas externos. Permite resolver al instante las preguntas más frecuentes, entregar información detallada sobre productos, servicios o programas académicos, registrar tickets iniciales y direccionar a tu sitio web o a un asesor humano en vivo mediante Chat Multiagente.',
      en: 'A 24/7 automated menu bot requiring no backend integration. It resolves FAQs instantly, delivers structured product, service, or academic information, logs initial tickets, and routes visitors to your website or live advisors via Multi-Agent Chat.',
    },
    benefits: {
      es: [
        'Despliegue rápido sin depender de integraciones técnicas ni desarrollo en ERP.',
        'Atención inmediata 7×24 para registro de tickets y consultas frecuentes.',
        'Ideal para información comercial, académica, horarios, requisitos y sedes.',
        'Transferencia fluida a asesores humanos cuando el usuario requiere atención personalizada.',
      ],
      en: [
        'Rapid deployment without waiting on backend or ERP integrations.',
        'Instant 24/7 ticket intake and FAQ resolution.',
        'Ideal for commercial catalogs, academic info, hours, and branch locations.',
        'Smooth handoff to human advisors whenever personalized support is needed.',
      ],
    },
    useCases: {
      es: ['Registro de tickets', 'Información comercial', 'Información académica', 'Preguntas frecuentes'],
      en: ['Ticket intake', 'Product/Service info', 'Academic inquiries', 'FAQs'],
    },
  },
  {
    id: 'chatbot-encuestas',
    icon: 'clipboard-list',
    integrationType: {
      es: 'Captura y exportación ágil',
      en: 'Fast capture & export',
    },
    availability: '24/7',
    title: {
      es: 'Chatbot de Encuestas',
      en: 'Survey Chatbot',
    },
    shortDesc: {
      es: 'Efectúa encuestas automatizadas con preguntas de selección múltiple o respuesta abierta para captura de información y actualización de datos.',
      en: 'Run automated surveys with multiple-choice or open-ended questions for data capture, feedback, and contact updates.',
    },
    summary: {
      es: 'A través de este robot conversacional podrás aplicar encuestas de satisfacción, NPS, estudios rápidos o formularios de actualización de datos directamente en el canal donde ya conversan tus clientes. Soporta preguntas de selección múltiple y respuesta abierta con almacenamiento estructurado para análisis inmediato.',
      en: 'Execute CSAT, NPS, pulse studies, or data-update forms right inside the messaging channels your customers already use. Supports both multiple-choice and open-ended responses stored in structured datasets ready for immediate analysis.',
    },
    benefits: {
      es: [
        'Preguntas combinadas de selección múltiple y respuesta abierta en un flujo natural.',
        'Mayor tasa de finalización frente a formularios largos enviados por correo.',
        'Ideal para captura de información, sondeos post-atención y actualización de datos.',
        'Resultados estructurados y exportables para medición de experiencia del cliente.',
      ],
      en: [
        'Supports both multiple-choice and open-ended answers in a natural flow.',
        'Higher completion rates than traditional email web forms.',
        'Ideal for post-service CSAT, information capture, and contact enrichment.',
        'Structured, exportable datasets for actionable CX reporting.',
      ],
    },
    useCases: {
      es: ['Encuestas NPS / CSAT', 'Selección múltiple', 'Respuesta abierta', 'Actualización de datos'],
      en: ['NPS / CSAT Surveys', 'Multiple choice', 'Open answers', 'Data updates'],
    },
  },
  {
    id: 'chatbot-pedidos',
    icon: 'shopping-bag',
    integrationType: {
      es: 'Integración vía API',
      en: 'API Integration',
    },
    availability: '24/7',
    title: {
      es: 'Chatbot Toma de Pedidos',
      en: 'Order-Taking Chatbot',
    },
    shortDesc: {
      es: 'Robot conversacional que consulta información en línea para responder solicitudes de compra y almacena pedidos mediante API de integración.',
      en: 'Conversational ordering bot that queries live catalog/availability and stores customer orders via API integration.',
    },
    summary: {
      es: 'Robot de conversación especializado en toma de pedidos que consulta en línea disponibilidad, precios, referencias o cobertura para responder en tiempo real a tus clientes. Almacena automáticamente cada pedido y sus datos asociados directamente en tu sistema comercial o ERP a través de API de integración.',
      en: 'An order-taking conversational robot that checks real-time availability, pricing, SKUs, or delivery coverage to answer buyer requests instantly—storing confirmed order details directly into your commerce platform or ERP via API integration.',
    },
    benefits: {
      es: [
        'Recepción automática de pedidos 24/7 sin errores de transcripción manual.',
        'Consulta en línea de catálogo, disponibilidad y condiciones de entrega.',
        'Almacenamiento directo en tu ERP, e-commerce o CRM mediante API.',
        'Escalamiento inmediato a un asesor comercial para pedidos especiales o B2B.',
      ],
      en: [
        '24/7 automated order capture with zero manual transcription errors.',
        'Live catalog, inventory, and delivery lookup during the conversation.',
        'Direct storage into your ERP, e-commerce, or CRM with real-time synchronization.',
        'Instant escalation to a sales advisor for bespoke or B2B orders.',
      ],
    },
    useCases: {
      es: ['Catálogo en línea', 'Registro vía API', 'Confirmación automática', 'Pedidos B2B / B2C'],
      en: ['Live catalog lookup', 'API order sync', 'Instant confirmation', 'B2B / B2C orders'],
    },
  },
  {
    id: 'chatbot-cobranzas',
    icon: 'wallet',
    integrationType: {
      es: 'Integración con cobranzas',
      en: 'Collections API Integration',
    },
    availability: '24/7',
    title: {
      es: 'Chatbot de Cobranzas',
      en: 'Collections & Billing Chatbot',
    },
    shortDesc: {
      es: 'Consulta en línea obligaciones pendientes, fechas de pago, vencimientos y montos a pagar, integrado con tu aplicativo de cobranzas.',
      en: 'Real-time lookup of pending balances, due dates, payment schedules, and amounts due—integrated with your billing/collections platform.',
    },
    summary: {
      es: 'Permite a tus clientes consultar en línea y de forma autónoma información sobre obligaciones pendientes, fechas de pago, fechas de vencimiento, montos a pagar y enlaces o instrucciones de recaudo. Es 100% adaptable según las reglas de negocio de cada empresa e integrado con tus aplicativos de cobranzas.',
      en: 'Allows customers to securely look up pending balances, due dates, payment deadlines, amounts owed, and payment instructions 24/7. Tailored to your business rules and integrated directly with your collections or billing platform.',
    },
    benefits: {
      es: [
        'Autogestión de saldos, fechas de corte, vencimientos y montos en segundos.',
        'Reducción de llamadas repetitivas de consulta de cartera en tu Call Center.',
        'Flujos adaptables a acuerdos de pago, recordatorios y envío de soportes.',
        'Integración segura con tus aplicativos de facturación y cobranzas.',
      ],
      en: [
        'Instant self-service lookup of balances, due dates, and payment amounts.',
        'Cuts repetitive billing-status calls to your live Call Center.',
        'Configurable flows for payment promises, reminders, and receipts.',
        'Secure integration with your billing and collections applications.',
      ],
    },
    useCases: {
      es: ['Obligaciones pendientes', 'Fechas de vencimiento', 'Montos a pagar', 'Integración cartera'],
      en: ['Pending balances', 'Due dates', 'Amounts owed', 'Billing integration'],
    },
  },
  {
    id: 'chatbot-citas-medicas',
    icon: 'stethoscope',
    integrationType: {
      es: 'Integración agenda médica',
      en: 'Clinical Agenda Integration',
    },
    availability: '24/7',
    title: {
      es: 'Chatbot de Citas Médicas',
      en: 'Medical Appointments Chatbot',
    },
    shortDesc: {
      es: 'Consulta en línea disponibilidad por sedes y especialidades para que los pacientes autogestionen citas 24/7, con preparación de exámenes y ubicaciones.',
      en: 'Checks live slot availability by branch and specialty so patients self-book appointments 24/7, including exam prep and clinic locations.',
    },
    summary: {
      es: 'Robot de conversación dirigido al agendamiento de citas médicas que consulta en línea la disponibilidad por sedes y/o especialidades directamente en tu calendario clínico. Tus pacientes autogestionan asignación, confirmación o cancelación en cualquier horario y día de la semana, recibiendo además preparación de exámenes, ubicación de sedes y recomendaciones previas.',
      en: 'A healthcare conversational bot built for medical appointment scheduling. It queries live availability across branches and specialties straight from your clinical calendar so patients book, confirm, or cancel 24/7—and automatically sends exam preparation guides and clinic directions.',
    },
    benefits: {
      es: [
        'Autogestión de citas médicas 24/7 por sede, especialidad y profesional.',
        'Integración directa con tu aplicativo o software de agenda médica.',
        'Envío automático de preparación de exámenes, requisitos y ubicación de sedes.',
        'Complemento perfecto con el Call Center médico de Fiumi para casos complejos.',
      ],
      en: [
        '24/7 patient self-scheduling by location, specialty, and practitioner.',
        'Direct integration with your medical scheduling software.',
        'Automated delivery of exam preparation instructions and branch maps.',
        'Pairs seamlessly with Fiumi’s medical Call Center for complex cases.',
      ],
    },
    useCases: {
      es: ['Disponibilidad por sede', 'Especialidades en línea', 'Preparación de exámenes', 'Ubicación de sedes'],
      en: ['Branch availability', 'Live specialties', 'Exam prep guides', 'Clinic directions'],
    },
  },
]
