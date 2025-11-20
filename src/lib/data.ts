import { BusinessModel, CanvasBlock, Recommendation } from "@/lib/types";

export const SECTOR_TRENDS: Record<string, { tendencias: string[]; palancas: string[] }> = {
  Ecommerce: {
    tendencias: [
      "Live shopping y demostraciones interactivas",
      "Logística de última milla con alianzas locales",
      "Compras recurrentes con bundles dinámicos",
    ],
    palancas: [
      "Programas de fidelidad conectados con CRM",
      "Optimización del embudo de conversión con personalización",
      "Estrategias omnicanal para recuperar carritos",
    ],
  },
  SaaS: {
    tendencias: [
      "Planes modulares y pricing basado en uso real",
      "Integraciones nativas con ecosistemas claves",
      "Customer success proactivo con datos en tiempo real",
    ],
    palancas: [
      "Upselling a través de funciones premium recurrentes",
      "Activación guiada con product tours y playbooks",
      "Segmentación de clientes por jobs-to-be-done",
    ],
  },
  "Contenido / Medios": {
    tendencias: [
      "Formatos interactivos y experiencias inmersivas",
      "Monetización híbrida: membresía + patrocinios contextuales",
      "Comunidades premium alrededor de verticales nicho",
    ],
    palancas: [
      "Bundles de contenido cross-platform",
      "Uso de datos de audiencia para branded content",
      "Eventos digitales como vía de monetización",
    ],
  },
  Servicios: {
    tendencias: [
      "Productización de servicios recurrentes",
      "Automatización de procesos de adquisición",
      "Modelos outcomes-based con pricing variable",
    ],
    palancas: [
      "Lead scoring para priorizar oportunidades",
      "Ofertas de entrada empaquetadas para generar confianza",
      "Programas de referidos con seguimiento",
    ],
  },
};

export const MODELO_ESTRATEGIAS: Record<BusinessModel, Recommendation[]> = {
  Publicidad: [
    {
      titulo: "Crear paquetes patrocinados de alto valor",
      descripcion:
        "Estructura ofertas para marcas que integren contenido, producto y comunidad con tarifas escalonadas.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Monetización",
      etiquetas: ["brand deals", "bundles", "comunidad"],
    },
    {
      titulo: "Implementar formatos interactivos",
      descripcion:
        "Agrega experiencias patrocinadas (quizzes, calculadoras, microapps) que mejoren el engagement y eleven CPMs.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Producto",
      etiquetas: ["engagement", "interactivo"],
    },
  ],
  Suscripción: [
    {
      titulo: "Diseñar escalera de valor",
      descripcion:
        "Crea niveles progresivos con beneficios claros (comunidad, soporte prioritario, contenido exclusivo).",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Retención",
      etiquetas: ["pricing", "valor"],
    },
    {
      titulo: "Optimizar onboarding",
      descripcion:
        "Implementa journeys personalizadas y activadores automáticos para convertir pruebas en pagos recurrentes.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Activación",
      etiquetas: ["onboarding", "automatización"],
    },
  ],
  Ecommerce: [
    {
      titulo: "Bundles dinámicos",
      descripcion:
        "Ofrece paquetes inteligentes basados en comportamientos de compra y métricas de margen para elevar el ticket promedio.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Revenue",
      etiquetas: ["ticket promedio", "personalización"],
    },
    {
      titulo: "Programa de retención",
      descripcion:
        "Lanza un plan de recompensas ligado a recurrencia y referidos para elevar LTV y reducir CAC.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Retención",
      etiquetas: ["fidelidad", "referidos"],
    },
  ],
  Consultoría: [
    {
      titulo: "Productizar oferta base",
      descripcion:
        "Genera paquetes estándar con entregables claros que permitan escalar ventas sin involucrar al equipo senior.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Escalabilidad",
      etiquetas: ["productización", "procesos"],
    },
    {
      titulo: "Modelo retainer",
      descripcion:
        "Complementa proyectos one-shot con retainer mensual para soporte continuo y revenue recurrente.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Monetización",
      etiquetas: ["retainer", "upsell"],
    },
  ],
  Marketplace: [
    {
      titulo: "Comisiones dinámicas",
      descripcion:
        "Implementa fees diferenciados según desempeño, vertical o acceso a herramientas premium.",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Monetización",
      etiquetas: ["pricing", "dinámico"],
    },
    {
      titulo: "Garantías de confianza",
      descripcion:
        "Introduce seguros, escrow o verificaciones avanzadas para elevar conversión y reducir fricción.",
      impacto: "medio",
      esfuerzo: "alto",
      categoria: "Confianza",
      etiquetas: ["riesgo", "conversión"],
    },
  ],
  Freemium: [
    {
      titulo: "Triggers de upgrade contextuales",
      descripcion:
        "Identifica momentos de alto valor en los que bloquear funciones premium y mostrar la propuesta de pago.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Conversiones",
      etiquetas: ["upgrade", "product-led"],
    },
    {
      titulo: "Métricas de uso",
      descripcion:
        "Implementa límites suaves (soft caps) y dashboards de impacto para incentivar planes superiores.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Producto",
      etiquetas: ["pricing", "engagement"],
    },
  ],
  "Servicios Digitales": [
    {
      titulo: "Modelos por desempeño",
      descripcion:
        "Ofrece pricing ligado a métricas de resultado (CPA, revenue share) para diferenciarte de competidores.",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Monetización",
      etiquetas: ["performance", "pricing"],
    },
    {
      titulo: "Sistemas automatizados",
      descripcion:
        "Integra automatizaciones (reportes, NPS, entregables) que liberen horas y mejoren márgenes.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Escalabilidad",
      etiquetas: ["automatización", "márgenes"],
    },
  ],
  Contenido: [
    {
      titulo: "Membresía community-first",
      descripcion:
        "Construye una suscripción que combine contenido premium, eventos y perks con marcas aliadas.",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Monetización",
      etiquetas: ["community", "membresía"],
    },
    {
      titulo: "Licenciamiento de IP",
      descripcion:
        "Explora acuerdos de licenciamiento y distribución con plataformas que amplifiquen tu alcance.",
      impacto: "medio",
      esfuerzo: "alto",
      categoria: "Escala",
      etiquetas: ["licencias", "alianzas"],
    },
  ],
};

export const OBJETIVO_PLANTILLAS: Record<string, Recommendation[]> = {
  Crecimiento: [
    {
      titulo: "Motor de referidos escalable",
      descripcion:
        "Diseña un programa de referidos con incentivos progresivos y tracking end-to-end.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Adquisición",
      etiquetas: ["referidos", "growth"],
    },
    {
      titulo: "SEO temático profundo",
      descripcion:
        "Crea clústeres de contenido y activos descargables para dominar nichos clave.",
      impacto: "medio",
      esfuerzo: "alto",
      categoria: "Adquisición",
      etiquetas: ["seo", "contenido"],
    },
  ],
  Monetización: [
    {
      titulo: "Pricing basado en valor",
      descripcion:
        "Revisa pricing usando research con clientes y análisis de disposición a pagar.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Revenue",
      etiquetas: ["pricing", "research"],
    },
    {
      titulo: "Ofertas complementarias",
      descripcion:
        "Desarrolla add-ons o servicios premium para capturar más valor del cliente actual.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Upsell",
      etiquetas: ["bundle", "upsell"],
    },
  ],
  Retención: [
    {
      titulo: "Mapa de jornada del cliente",
      descripcion:
        "Identifica momentos de fricción y diseña experiencias que potencien el valor recurrente.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Retención",
      etiquetas: ["journey", "CS"],
    },
    {
      titulo: "Programas de éxito del cliente",
      descripcion:
        "Implementa check-ins proactivos y playbooks de salud para prevenir churn.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Customer Success",
      etiquetas: ["churn", "playbooks"],
    },
  ],
  "Reducir costos": [
    {
      titulo: "Automatización de backoffice",
      descripcion:
        "Digitaliza procesos repetitivos (facturación, soporte, reportes) para liberar horas operativas.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Eficiencia",
      etiquetas: ["automatización", "costos"],
    },
    {
      titulo: "Análisis de márgenes",
      descripcion:
        "Mapea unit economics por segmento y ajusta precios, comisiones o costos variables.",
      impacto: "medio",
      esfuerzo: "alto",
      categoria: "Finanzas",
      etiquetas: ["márgenes", "unit economics"],
    },
  ],
  Expansión: [
    {
      titulo: "Pruebas rápidas de nuevos mercados",
      descripcion:
        "Valida demanda en nuevos países/segmentos con landing pages dedicadas y campañas controladas.",
      impacto: "alto",
      esfuerzo: "medio",
      categoria: "Experimentación",
      etiquetas: ["expansión", "go to market"],
    },
    {
      titulo: "Alianzas estratégicas",
      descripcion:
        "Cierra partnerships con actores complementarios para acelerar penetración.",
      impacto: "medio",
      esfuerzo: "alto",
      categoria: "Alianzas",
      etiquetas: ["partners", "ecosistema"],
    },
  ],
};

export const RECURSOS_HABILITADORES: Record<string, Recommendation[]> = {
  "Equipo comercial": [
    {
      titulo: "Playbook comercial consultivo",
      descripcion:
        "Formaliza guiones, señales de compra y frameworks de priorización para el equipo.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Ventas",
      etiquetas: ["playbook", "ventas"],
    },
  ],
  "Capacidades tech": [
    {
      titulo: "Sistema de analítica unificado",
      descripcion:
        "Conecta datos de producto, marketing y revenue para decisiones basadas en evidencias.",
      impacto: "alto",
      esfuerzo: "alto",
      categoria: "Datos",
      etiquetas: ["analítica", "datos"],
    },
  ],
  Comunidad: [
    {
      titulo: "Activar embajadores",
      descripcion:
        "Identifica usuarios promotores y dales herramientas exclusivas para amplificar alcance.",
      impacto: "medio",
      esfuerzo: "bajo",
      categoria: "Comunidad",
      etiquetas: ["advocates", "UGC"],
    },
  ],
  Contenido: [
    {
      titulo: "Calendario de autoridad",
      descripcion:
        "Planifica columnas trimestrales con enfoque en problemáticas profundas del cliente.",
      impacto: "medio",
      esfuerzo: "medio",
      categoria: "Marketing",
      etiquetas: ["autoridad", "contenido"],
    },
  ],
};

export const KPI_SUGERIDOS: Record<string, string[]> = {
  Publicidad: ["CPM efectivo", "Tiempo en página", "Ingresos por sesión"],
  Suscripción: ["MRR", "Churn mensual", "Tiempo al valor"],
  Ecommerce: ["Conversion rate", "AOV", "LTV/CAC"],
  Consultoría: ["Tasa de cierre", "Utilización del equipo", "Ingreso recurrente"],
  Marketplace: ["GMV", "Take rate", "Fill rate"],
  Freemium: ["Activación", "Retención a 30 días", "Upgrades"],
  "Servicios Digitales": ["Horas facturables", "Margen bruto", "NPS"],
  Contenido: ["Lecturas recurrentes", "Ingresos por usuario", "Sponsors activos"],
};

export const KPI_OBJETIVOS: Record<string, string[]> = {
  Crecimiento: ["CAC", "Tasa de conversión", "Usuarios activos"],
  Monetización: ["ARPU", "Margen bruto", "Ingresos recurrentes"],
  Retención: ["Churn", "NPS", "LTV"],
  Expansión: ["Nuevos mercados activos", "Participación de mercado", "Ingresos internacionales"],
  "Reducir costos": ["Costo por lead", "Eficiencia operativa", "Margen operativo"],
};

export const CANVAS_BASE: Record<BusinessModel, CanvasBlock> = {
  Publicidad: {
    valueProposition: [
      "Audiencias segmentadas con alto engagement",
      "Contenido premium alineado a marcas",
      "Insights accionables de comportamiento",
    ],
    customerSegments: [
      "Marcas que buscan awareness en nichos específicos",
      "Agencias con cuentas premium",
      "Audiencia recurrente de la plataforma",
    ],
    channels: ["Newsletter curada", "Eventos patrocinados", "Alianzas con agencias"],
    revenueStreams: ["Campañas patrocinadas", "Branded content", "Eventos y workshops"],
    keyActivities: ["Producción de contenido", "Gestión de audiencias", "Ventas consultivas"],
    keyResources: ["Equipo editorial", "Datos de usuarios", "Red de marcas"],
    keyPartners: ["Agencias creativas", "Plataformas publicitarias", "Influencers especializados"],
    customerRelationships: ["Account managers dedicados", "Reportes de valor personalizados", "Activaciones exclusivas"],
    costStructure: ["Producción de contenido", "Ventas y account management", "Tecnología y analítica"],
  },
  Suscripción: {
    valueProposition: [
      "Acceso ilimitado a recursos exclusivos",
      "Comunidad activa y soporte experto",
      "Actualizaciones constantes y personalizadas",
    ],
    customerSegments: ["Profesionales con necesidad continua de contenido", "Equipos que requieren insights", "Usuarios premium"],
    channels: ["Producto digital", "Email marketing", "Programas de referidos"],
    revenueStreams: ["Planes mensuales", "Planes anuales", "Servicios profesionales complementarios"],
    keyActivities: ["Curación de contenido", "Customer success", "Optimización de producto"],
    keyResources: ["Plataforma tecnológica", "Equipo de contenido y producto", "Datos de uso"],
    keyPartners: ["Creadores de contenido", "Expertos invitados", "Integraciones tecnológicas"],
    customerRelationships: ["Onboarding guiado", "Touchpoints proactivos", "Comunidad moderada"],
    costStructure: ["Desarrollo de producto", "Team de soporte", "Producción de contenido"],
  },
  Ecommerce: {
    valueProposition: ["Selección curada", "Experiencia de compra rápida", "Servicio postventa superior"],
    customerSegments: ["Compradores digitales recurrentes", "Segmentos de nicho con necesidades específicas", "Clientes corporativos"],
    channels: ["Tienda online", "Marketplaces externos", "Campañas de performance"],
    revenueStreams: ["Venta directa", "Suscripciones/recompensas", "Servicios adicionales (envío, montaje)"],
    keyActivities: ["Gestión de inventario", "Marketing y growth", "Logística"],
    keyResources: ["Stock inteligente", "Data de compradores", "Red logística"],
    keyPartners: ["Logística 3PL", "Marcas exclusivas", "Plataformas de pago"],
    customerRelationships: ["Soporte 24/7", "Programas de fidelidad", "Personalización de comunicaciones"],
    costStructure: ["Adquisición de clientes", "Costos de producto", "Logística y fulfillment"],
  },
  Consultoría: {
    valueProposition: ["Expertise especializado", "Soluciones a medida", "Resultados medibles"],
    customerSegments: ["Empresas medianas en transformación", "Startups en escala", "Corporativos buscando innovación"],
    channels: ["Generación de leads inbound", "Eventos y workshops", "Alianzas estratégicas"],
    revenueStreams: ["Proyectos a medida", "Retainers mensuales", "Programas formativos"],
    keyActivities: ["Diagnósticos", "Diseño de soluciones", "Implementación y seguimiento"],
    keyResources: ["Talento senior", "Metodologías propietarias", "Casos de éxito"],
    keyPartners: ["Especialistas complementarios", "Firmas legales/financieras", "Plataformas tecnológicas"],
    customerRelationships: ["Consultoría cercana", "Informes ejecutivos", "Workshops participativos"],
    costStructure: ["Equipo experto", "Investigación y desarrollo", "Adquisición comercial"],
  },
  Marketplace: {
    valueProposition: ["Acceso a oferta y demanda en un mismo lugar", "Confianza y transparencia en transacciones", "Herramientas para vendedores"],
    customerSegments: ["Vendedores que buscan escala", "Compradores que necesitan variedad y confianza", "Operaciones B2B especializadas"],
    channels: ["Plataforma web/app", "Campañas de performance", "Programas de referidos"],
    revenueStreams: ["Comisiones por transacción", "Planes premium para proveedores", "Servicios financieros"],
    keyActivities: ["Garantizar liquidez del mercado", "Gestión de calidad", "Desarrollo de producto"],
    keyResources: ["Tecnología marketplace", "Data de transacciones", "Equipo de trust & safety"],
    keyPartners: ["Procesadores de pago", "Aseguradoras", "Partners logísticos"],
    customerRelationships: ["Soporte escalable", "Programas de fidelidad", "Gestión de cuentas clave"],
    costStructure: ["Tecnología", "Operaciones y soporte", "Marketing para balancear lados"],
  },
  Freemium: {
    valueProposition: ["Acceso gratis a funcionalidades clave", "Escalamiento sencillo a planes premium", "Impacto rápido"],
    customerSegments: ["Usuarios exploratorios", "Equipos pequeños", "Organizaciones que prueban antes de pagar"],
    channels: ["Producto", "Growth loops", "Integraciones"],
    revenueStreams: ["Planes premium", "Add-ons transaccionales", "Servicios profesionales"],
    keyActivities: ["Mejorar activación y retención", "Desarrollo de funcionalidades", "Análisis de uso"],
    keyResources: ["Producto robusto", "Datos de comportamiento", "Equipo de growth/product"],
    keyPartners: ["Integraciones clave", "Communities", "Afiliados/partners de canal"],
    customerRelationships: ["Auto-servicio guiado", "Soporte escalable", "Comunidad/recursos educativos"],
    costStructure: ["Infraestructura tecnológica", "Desarrollo de producto", "Atención al cliente"],
  },
  "Servicios Digitales": {
    valueProposition: ["Resultados medibles", "Agilidad y personalización", "Visibilidad de datos continua"],
    customerSegments: ["Marcas con operaciones digitales", "Equipos internos que requieren refuerzo", "Startups en crecimiento"],
    channels: ["Inbound marketing", "Outbound consultivo", "Alianzas con plataformas"],
    revenueStreams: ["Proyecto fijo", "Retainer por desempeño", "Revenue share"],
    keyActivities: ["Gestión de campañas", "Automatización", "Optimización constante"],
    keyResources: ["Talento multidisciplinario", "Herramientas tecnológicas", "Frameworks de delivery"],
    keyPartners: ["Plataformas de ads", "Herramientas de analytics", "Freelancers especialistas"],
    customerRelationships: ["Reporting recurrente", "QBR con clientes", "Slack/soporte dedicado"],
    costStructure: ["Equipo estratégico", "Licencias de herramientas", "Adquisición comercial"],
  },
  Contenido: {
    valueProposition: ["Narrativas profundas y únicas", "Comunidad comprometida", "Acceso a expertos y tendencias"],
    customerSegments: ["Audiencias nicho", "Decisores en industrias específicas", "Marcas que buscan autoridad"],
    channels: ["Plataforma propia", "Redes sociales especializadas", "Eventos y newsletters"],
    revenueStreams: ["Membresías", "Patrocinios curados", "Licencias de contenido"],
    keyActivities: ["Producción editorial", "Gestión de comunidad", "Distribución multicanal"],
    keyResources: ["Equipo creativo", "Propiedad intelectual", "Base de audiencia"],
    keyPartners: ["Expertos", "Plataformas de distribución", "Marcas alineadas"],
    customerRelationships: ["Comunicación bidireccional", "Experiencias exclusivas", "Eventos en vivo"],
    costStructure: ["Producción y edición", "Tecnología y hosting", "Marketing y alianzas"],
  },
};
