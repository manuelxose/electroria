import rawLegacyBlogPosts from "./generated/legacy-blog-posts.json";
import { editorialArticles } from "./articles";
import { extendLegacyHtml } from "./articles/legacy-extensions";
import { localLandings } from "./local-landings";

export type ContentOrigin =
  | "existing"
  | "inferred"
  | "proposed"
  | "pending_manual_validation";

export interface SeoEntry {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export interface NavEntry {
  label: string;
  path: string;
}

export interface MetricEntry {
  value: string;
  label: string;
  detail: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ServiceEntry {
  key: string;
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  heroTitle: string;
  heroIntro: string;
  badge: string;
  seo: SeoEntry;
  highlights: string[];
  deliverables: string[];
  sectors: string[];
  differentiators: string[];
  faqs: FaqEntry[];
  origin: ContentOrigin;
}

export interface HighlightCard {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface CoverageEntry {
  title: string;
  description: string;
}

export interface ContentSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: NavEntry[];
}

export interface InfoPageEntry {
  key: string;
  eyebrow: string;
  title: string;
  intro: string;
  seo: SeoEntry;
  image?: string;
  heroChips?: NavEntry[];
  highlights?: HighlightCard[];
  sections: ContentSection[];
  faqs?: FaqEntry[];
  ctaLabel?: string;
  ctaPath?: string;
  origin: ContentOrigin;
}

type LegacyBlogPostRaw = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  contentHtml: string;
  sourceUrl: string;
};

export interface BlogCategoryEntry {
  slug: string;
  label: string;
  description: string;
}

export interface BlogPostEntry {
  slug: string;
  title: string;
  summary: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  contentHtml: string;
  readingTimeMinutes: number;
  seo: SeoEntry;
  sourceUrl: string;
  origin: ContentOrigin;
}

export interface LegacyRedirectEntry {
  from: string;
  to: string;
  statusCode: 301 | 302;
}

export const SITE_URL = "https://electroria.com";
export const SITE_NAME = "Electroria";
export const SITE_LEGAL_NAME = "Electroria";
export const SITE_EMAIL = "oficina@electroria.com";
export const SITE_PHONE = "+34682047802";
export const SITE_PHONE_LABEL = "682 04 78 02";
export const SITE_PHONE_ALT = "+34606992140";
export const SITE_PHONE_ALT_LABEL = "606 99 21 40";
export const SITE_WHATSAPP =
  "https://wa.me/34682047802?text=" +
  encodeURIComponent("Hola, necesito información sobre un servicio eléctrico.");
export const SITE_ADDRESS = "Calle Alfonso XIII, 15, 36204 Vigo, Pontevedra";
export const SITE_REGION = "Vigo y Galicia";
export const SITE_CITY = "Vigo";
export const SITE_TAGLINE =
  "Instalaciones eléctricas, cuadros a medida, mantenimiento y respuesta técnica para viviendas, comercio e industria en Galicia.";

export const siteIdentityNotes = [
  {
    label: "Marca pública",
    value: SITE_NAME,
    origin: "existing" as ContentOrigin,
  },
  {
    label: "Dirección canónica",
    value: SITE_ADDRESS,
    origin: "existing" as ContentOrigin,
  },
  {
    label: "Teléfonos canónicos",
    value: `${SITE_PHONE_LABEL} / ${SITE_PHONE_ALT_LABEL}`,
    origin: "existing" as ContentOrigin,
  },
  {
    label: "Email canónico",
    value: SITE_EMAIL,
    origin: "existing" as ContentOrigin,
  },
];

export const primaryNavigation: NavEntry[] = [
  { label: "Servicios", path: "/servicios" },
  { label: "Empresa", path: "/empresa" },
  { label: "Cobertura", path: "/zonas" },
  { label: "Proyectos", path: "/proyectos" },
  { label: "Certificaciones", path: "/certificaciones" },
  { label: "Blog", path: "/blog" },
  { label: "Contacto", path: "/contacto" },
];

export const footerLinks: NavEntry[] = [
  { label: "Inicio", path: "/" },
  { label: "Servicios", path: "/servicios" },
  { label: "Empresa", path: "/empresa" },
  { label: "Cobertura", path: "/zonas" },
  { label: "Blog", path: "/blog" },
  { label: "Boletín eléctrico (CIE)", path: "/boletin-electrico" },
  { label: "Punto de recarga", path: "/punto-de-recarga" },
  { label: "Revisión de vivienda antigua", path: "/revision-instalacion-electrica-vivienda" },
  { label: "Calculadoras", path: "/herramientas" },
  { label: "Administradores de fincas", path: "/administradores-de-fincas" },
  { label: "Contacto", path: "/contacto" },
];

export const legalLinks: NavEntry[] = [
  { label: "Aviso legal", path: "/aviso-legal" },
  { label: "Privacidad", path: "/privacidad" },
  { label: "Cookies", path: "/cookies" },
];

export const heroHighlights = [
  "Instalaciones eléctricas completas para vivienda, local y nave industrial",
  "Cuadros eléctricos a medida, mantenimiento preventivo y soporte de emergencia 24/7",
  "Ejecución conforme a REBT con foco en seguridad, continuidad y documentación",
];

export const trustMetrics: MetricEntry[] = [
  {
    value: "REBT",
    label: "normativa aplicada",
    detail: "Diseño y ejecución conforme al Reglamento Electrotécnico de Baja Tensión vigente.",
  },
  {
    value: "24/7",
    label: "emergencias eléctricas",
    detail: "Respuesta prioritaria para averías con impacto sobre seguridad o continuidad de servicio.",
  },
  {
    value: "Vigo",
    label: "base operativa",
    detail: "Atención directa en Vigo y área metropolitana, con proyectos programados en toda Galicia.",
  },
  {
    value: "Etiquetado",
    label: "y documentado",
    detail: "Cuadros etiquetados, esquemas y documentación preparada en cada intervención.",
  },
];

export const competitiveAdvantages: HighlightCard[] = [
  {
    title: "Diagnóstico claro desde el primer contacto",
    description:
      "No vendemos una intervención estándar por defecto. Revisamos alcance, riesgos y urgencia antes de presupuestar.",
  },
  {
    title: "Ingeniería y ejecución con criterio de continuidad",
    description:
      "Diseñamos la solución para que la instalación soporte uso real, crecimiento y mantenimiento posterior.",
  },
  {
    title: "Normativa, certificación y documentación",
    description:
      "Trabajamos con REBT, boletines, cuadros etiquetados y cierres de trabajo preparados para auditoría o inspección.",
  },
  {
    title: "Cobertura técnica y seguimiento postventa",
    description:
      "Mantenimiento, ajustes y respuesta ante incidencias para que la instalación no dependa de improvisación.",
  },
];

export const coverageHighlights: CoverageEntry[] = [
  {
    title: "Vigo y área metropolitana",
    description:
      "Cobertura prioritaria en Vigo, Mos, Nigrán, Gondomar, Redondela y entorno inmediato.",
  },
  {
    title: "Pontevedra y eje atlántico",
    description:
      "Actuaciones programadas y mantenimientos en Pontevedra, Vilagarcía, Santiago y A Coruña según carga y alcance.",
  },
  {
    title: "Galicia para proyectos planificados",
    description:
      "Instalaciones, cuadros y automatización en el conjunto de Galicia cuando el proyecto lo justifica.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Revisión técnica y toma de datos",
    description:
      "Aterrizamos uso, potencia, normativa, urgencia y condiciones de la instalación antes de definir propuesta.",
  },
  {
    title: "Propuesta, alcance y presupuesto",
    description:
      "Planteamos solución, materiales, plazos y documentación necesaria sin dejar ambigüedad operativa.",
  },
  {
    title: "Ejecución coordinada",
    description:
      "Trabajamos por fases para reducir impacto en la actividad y asegurar seguridad durante la intervención.",
  },
  {
    title: "Verificación, certificación y entrega",
    description:
      "Probamos, etiquetamos, documentamos y cerramos la instalación con la trazabilidad que exige explotación real.",
  },
];

export const homeFaqs: FaqEntry[] = [
  {
    question: "¿Trabajáis solo en Vigo?",
    answer:
      "Nuestra cobertura principal está en Vigo y Pontevedra, pero asumimos proyectos en Galicia cuando el alcance y la planificación encajan.",
  },
  {
    question: "¿Podéis emitir certificados y boletines?",
    answer:
      "Sí. Ejecutamos instalaciones conforme a normativa y dejamos preparada la documentación técnica necesaria para legalización y entrega.",
  },
  {
    question: "¿Atendéis emergencias fuera de horario?",
    answer:
      "Sí. El servicio 24/7 está orientado a averías eléctricas con impacto operativo o de seguridad y se prioriza por criticidad.",
  },
  {
    question: "¿Ofrecéis mantenimiento preventivo?",
    answer:
      "Sí. Diseñamos revisiones periódicas para viviendas, locales y entornos industriales donde la continuidad eléctrica es crítica.",
  },
  {
    question: "¿Cuánto cuesta una instalación eléctrica en Vigo?",
    answer:
      "El coste depende del alcance, la potencia necesaria, el tipo de inmueble y el estado de la instalación existente. Tras una revisión inicial sin compromiso, preparamos un presupuesto detallado y cerrado.",
  },
  {
    question: "¿Hacéis reformas eléctricas parciales o solo proyectos completos?",
    answer:
      "Hacemos ambas cosas. Podemos intervenir en un cuadro, una zona concreta o una acometida sin necesidad de abordar toda la instalación. El alcance se define siempre antes de ejecutar.",
  },
  {
    question: "¿Qué diferencia hay entre mantenimiento preventivo y correctivo?",
    answer:
      "El preventivo son revisiones periódicas planificadas para detectar problemas antes de que fallen. El correctivo es la reparación cuando ya ha ocurrido la avería. Ofrecemos ambos y podemos combinarlos en un plan de servicio.",
  },
];

export const services: ServiceEntry[] = [
  {
    key: "instalaciones-electricas",
    slug: "instalaciones-electricas",
    name: "Instalaciones eléctricas completas",
    shortName: "Instalaciones eléctricas",
    summary:
      "Diseño y ejecución de instalaciones eléctricas para vivienda, comercio, oficinas y pequeña industria en Galicia.",
    heroTitle:
      "Instalaciones eléctricas completas con foco en seguridad, escalabilidad y cumplimiento normativo.",
    heroIntro:
      "Resolvemos altas, reformas, ampliaciones y nuevas instalaciones con criterios técnicos claros, documentación trazable y materiales contrastados.",
    badge: "Servicio principal",
    seo: {
      title: "Instalaciones eléctricas en Vigo y Galicia",
      description:
        "Diseño, reforma y ejecución de instalaciones eléctricas para viviendas, locales y naves con instaladores autorizados en Vigo y Galicia.",
      path: "/servicios/instalaciones-electricas",
      keywords: [
        "instalaciones electricas en vigo",
        "electricistas autorizados galicia",
        "reforma electrica vivienda",
      ],
    },
    highlights: [
      "Nuevas instalaciones y reformas integrales",
      "Distribución interior, iluminación y protecciones",
      "Certificación y adecuación a REBT",
    ],
    deliverables: [
      "Proyecto o replanteo técnico según alcance",
      "Cuadro general y protecciones dimensionadas",
      "Cableado, canalización, pruebas y documentación final",
    ],
    sectors: ["Vivienda", "Locales comerciales", "Oficinas", "Naves y talleres"],
    differentiators: [
      "Dimensionado realista para uso actual y futuras ampliaciones",
      "Coordinación con reforma, climatización y otros gremios",
      "Entrega final preparada para explotación y mantenimiento",
    ],
    faqs: [
      {
        question: "¿Adaptáis instalaciones antiguas a normativa actual?",
        answer:
          "Sí. Auditamos la instalación existente y planteamos la adecuación mínima o integral según riesgo, uso y presupuesto.",
      },
      {
        question: "¿Trabajáis obra nueva y reforma?",
        answer:
          "Sí. Cubrimos desde replanteo inicial hasta reforma parcial o completa de instalaciones existentes.",
      },
    ],
    origin: "existing",
  },
  {
    key: "cuadros-electricos",
    slug: "cuadros-electricos",
    name: "Cuadros eléctricos a medida",
    shortName: "Cuadros a medida",
    summary:
      "Diseño, fabricación, cableado y puesta en marcha de cuadros eléctricos personalizados para instalaciones residenciales, comerciales e industriales.",
    heroTitle:
      "Cuadros eléctricos a medida para proteger, distribuir y ordenar la instalación con criterio técnico real.",
    heroIntro:
      "Diseñamos cuadros domésticos, terciarios e industriales con selección de componentes, etiquetado y documentación preparados para mantenimiento y ampliación.",
    badge: "Especialidad",
    seo: {
      title: "Cuadros eléctricos a medida en Galicia",
      description:
        "Fabricación y montaje de cuadros eléctricos a medida con componentes de primeras marcas, etiquetado y puesta en marcha en Galicia.",
      path: "/servicios/cuadros-electricos",
      keywords: [
        "cuadros electricos a medida",
        "cuadros electricos galicia",
        "montaje cuadro electrico",
      ],
    },
    highlights: [
      "Cuadros generales, secundarios y maniobra",
      "Componentes Schneider, ABB, Siemens o equivalentes",
      "Etiquetado, esquemas y trazabilidad de circuito",
    ],
    deliverables: [
      "Diseño funcional y selección de protecciones",
      "Armario, cableado interno y pruebas previas",
      "Instalación, puesta en marcha y documentación",
    ],
    sectors: ["Residencial", "Terciario", "Pequeña industria", "Automatización"],
    differentiators: [
      "Cuadros preparados para mantenimiento posterior",
      "Separación de circuitos y orden interno orientados a explotación real",
      "Integración con automatización y control cuando aplica",
    ],
    faqs: [
      {
        question: "¿Fabricáis cuadros nuevos o también sustituís existentes?",
        answer:
          "Hacemos ambas cosas. Podemos fabricar desde cero o rehacer cuadros antiguos cuando ya no ofrecen seguridad ni margen de crecimiento.",
      },
      {
        question: "¿Entregáis esquemas y etiquetado?",
        answer:
          "Sí. Es parte del valor del servicio porque reduce tiempos de diagnóstico y facilita futuras intervenciones.",
      },
    ],
    origin: "existing",
  },
  {
    key: "mantenimiento-preventivo",
    slug: "mantenimiento-preventivo",
    name: "Mantenimiento preventivo",
    shortName: "Mantenimiento",
    summary:
      "Planes de revisión periódica para reducir averías, anticipar riesgos y asegurar continuidad eléctrica en instalaciones críticas.",
    heroTitle:
      "Mantenimiento preventivo para evitar paradas, averías recurrentes y costes derivados de una instalación sin control.",
    heroIntro:
      "Revisamos cuadros, protecciones, aprietes, consumos, cableado visible y puntos de degradación para detectar problemas antes de que escalen.",
    badge: "Continuidad",
    seo: {
      title: "Mantenimiento eléctrico preventivo en Vigo",
      description:
        "Revisiones eléctricas periódicas, mantenimiento preventivo y seguimiento técnico para comercio, oficinas e industria en Vigo y Galicia.",
      path: "/servicios/mantenimiento-preventivo",
      keywords: [
        "mantenimiento electrico preventivo",
        "revision instalacion electrica vigo",
        "mantenimiento cuadros electricos",
      ],
    },
    highlights: [
      "Revisiones planificadas y partes de seguimiento",
      "Detección temprana de calentamientos y fallos",
      "Menos incidencias y mejor continuidad operativa",
    ],
    deliverables: [
      "Plan periódico adaptado a criticidad y uso",
      "Informe de incidencias, recomendaciones y prioridades",
      "Histórico técnico para seguimiento y auditoría",
    ],
    sectors: ["Comunidades", "Retail", "Hostelería", "Industria ligera"],
    differentiators: [
      "Mantenimiento orientado a riesgo real, no a visitas vacías",
      "Documentación acumulativa para entender la evolución de la instalación",
      "Capacidad de coordinar correctivos y mejoras detectadas",
    ],
    faqs: [
      {
        question: "¿Cada cuánto recomendáis revisar una instalación?",
        answer:
          "Depende del entorno, la carga y el impacto de una avería. En entornos operativos proponemos periodicidad fija y ajustes según hallazgos.",
      },
      {
        question: "¿Incluís correctivos en el mantenimiento?",
        answer:
          "Podemos separar preventivo y correctivo o trabajar con una bolsa de actuaciones priorizadas según el plan acordado.",
      },
    ],
    origin: "existing",
  },
  {
    key: "automatizacion-industrial",
    slug: "automatizacion-industrial",
    name: "Automatización industrial",
    shortName: "Automatización",
    summary:
      "Automatización de maniobras, control de procesos y modernización de cuadros para mejorar fiabilidad y explotación.",
    heroTitle:
      "Automatización industrial para ordenar maniobras, reducir intervención manual y ganar trazabilidad de proceso.",
    heroIntro:
      "Integramos cuadros, señales, PLC y elementos de control cuando la instalación necesita más fiabilidad, repetibilidad y capacidad de supervisión.",
    badge: "Control",
    seo: {
      title: "Automatización industrial eléctrica en Galicia",
      description:
        "Programación y adaptación de sistemas de automatización industrial, cuadros de control y maniobra eléctrica en Galicia.",
      path: "/servicios/automatizacion-industrial",
      keywords: [
        "automatizacion industrial galicia",
        "cuadros de control electrico",
        "programacion plc vigo",
      ],
    },
    highlights: [
      "Control de maniobras y secuencias",
      "Integración cuadro-sensórica-actuación",
      "Optimización de fiabilidad operativa",
    ],
    deliverables: [
      "Revisión de proceso y puntos de control",
      "Adaptación de cuadro y cableado de señales",
      "Puesta en marcha, pruebas y ajustes de lógica",
    ],
    sectors: ["Industria ligera", "Talleres", "Procesos auxiliares", "Instalaciones técnicas"],
    differentiators: [
      "Automatización aplicada a necesidad real, no a complejidad innecesaria",
      "Documentación de maniobra y puntos de fallo",
      "Compatibilidad con mantenimiento posterior y ampliaciones",
    ],
    faqs: [
      {
        question: "¿Solo trabajáis instalaciones nuevas?",
        answer:
          "No. Muchas actuaciones de automatización parten de cuadros o procesos existentes que necesitan ordenarse o modernizarse.",
      },
      {
        question: "¿Podéis integrar automatización con cuadros a medida?",
        answer:
          "Sí. Es uno de los escenarios más habituales cuando hay que rehacer control y protección al mismo tiempo.",
      },
    ],
    origin: "existing",
  },
  {
    key: "eficiencia-energetica",
    slug: "eficiencia-energetica",
    name: "Eficiencia energética",
    shortName: "Eficiencia energética",
    summary:
      "Medidas de optimización eléctrica para reducir consumo, mejorar reparto de carga y modernizar instalaciones ineficientes.",
    heroTitle:
      "Eficiencia energética con actuaciones medibles, no con recomendaciones genéricas sin impacto técnico.",
    heroIntro:
      "Revisamos consumos, distribución, iluminación, cuadros y hábitos de uso para proponer mejoras aplicables a cada instalación.",
    badge: "Optimización",
    seo: {
      title: "Eficiencia energética para instalaciones eléctricas",
      description:
        "Auditoría básica, mejora de consumo eléctrico, modernización de iluminación y optimización de instalaciones en Galicia.",
      path: "/servicios/eficiencia-energetica",
      keywords: [
        "eficiencia energetica electrica",
        "ahorro consumo electrico empresa",
        "iluminacion led galicia",
      ],
    },
    highlights: [
      "Auditoría básica de instalación y consumo",
      "Mejora de iluminación, protecciones y reparto",
      "Decisiones priorizadas por retorno y seguridad",
    ],
    deliverables: [
      "Diagnóstico de puntos de ineficiencia",
      "Plan de mejoras priorizadas por impacto",
      "Ejecución de actuaciones y validación final",
    ],
    sectors: ["Vivienda", "Retail", "Oficinas", "Instalaciones con consumo intensivo"],
    differentiators: [
      "Enfoque técnico y económico al mismo tiempo",
      "Mejoras compatibles con normativa y mantenimiento",
      "Capacidad de ejecutar lo recomendado sin depender de terceros",
    ],
    faqs: [
      {
        question: "¿La eficiencia energética es solo cambiar a LED?",
        answer:
          "No. La iluminación es una parte, pero también revisamos cuadros, repartos, hábitos de uso y protecciones para encontrar ahorro real.",
      },
      {
        question: "¿Hacéis la auditoría y también la ejecución?",
        answer:
          "Sí. Podemos hacer ambas fases para que el diagnóstico se convierta en una mejora implantada y verificable.",
      },
    ],
    origin: "existing",
  },
  {
    key: "emergencias-24-7",
    slug: "emergencias-24-7",
    name: "Emergencias 24/7",
    shortName: "Emergencias 24/7",
    summary:
      "Respuesta prioritaria ante averías, cortes, disparos recurrentes o incidencias eléctricas con impacto sobre seguridad o continuidad.",
    heroTitle:
      "Emergencias eléctricas 24/7 para recuperar servicio, reducir riesgo y estabilizar la instalación cuanto antes.",
    heroIntro:
      "Actuamos sobre averías urgentes, fallos de cuadro, disparos, pérdida de suministro interno y problemas eléctricos que no admiten espera.",
    badge: "Urgencias",
    seo: {
      title: "Electricista de urgencias 24 horas en Vigo",
      description:
        "Servicio de emergencias eléctricas 24/7 en Vigo y Galicia para averías, fallos de cuadro y cortes con respuesta técnica prioritaria.",
      path: "/servicios/emergencias-24-7",
      keywords: [
        "electricista urgencias vigo",
        "averia electrica 24 horas",
        "emergencia cuadro electrico galicia",
      ],
    },
    highlights: [
      "Averías con impacto operativo o de seguridad",
      "Diagnóstico rápido y estabilización inicial",
      "Seguimiento posterior para corregir causa raíz",
    ],
    deliverables: [
      "Atención prioritaria y diagnóstico en campo",
      "Corrección temporal o definitiva según escenario",
      "Informe de causa probable y recomendación de cierre",
    ],
    sectors: ["Vivienda", "Comercio", "Hostelería", "Pequeña industria"],
    differentiators: [
      "Respuesta pensada para contener el problema y documentarlo",
      "Capacidad de convertir la urgencia en plan correctivo ordenado",
      "Cobertura alineada con criticidad y disponibilidad real",
    ],
    faqs: [
      {
        question: "¿Cubrís cualquier incidencia como emergencia?",
        answer:
          "Priorizamos incidencias con riesgo eléctrico, interrupción de actividad o imposibilidad de uso normal de la instalación.",
      },
      {
        question: "¿La actuación de urgencia incluye reparación definitiva?",
        answer:
          "Cuando es viable sí. Si no, estabilizamos la situación y dejamos un plan claro para la corrección definitiva.",
      },
    ],
    origin: "existing",
  },
];

export const serviceCards = services;

export const serviceImages: Record<string, string> = {
  "instalaciones-electricas": "/assets/images/service-instalaciones.webp",
  "cuadros-electricos": "/assets/images/service-cuadros.webp",
  "mantenimiento-preventivo": "/assets/images/service-mantenimiento.webp",
  "automatizacion-industrial": "/assets/images/service-automatizacion.webp",
  "eficiencia-energetica": "/assets/images/service-eficiencia.webp",
  "emergencias-24-7": "/assets/images/service-emergencias.webp",
};

export function getServiceImage(slug: string): string | undefined {
  return serviceImages[slug];
}

export const serviceGroups = [
  {
    title: "Infraestructura eléctrica",
    description:
      "Servicios nucleares para diseño, ejecución y modernización de instalaciones y cuadros.",
    serviceSlugs: ["instalaciones-electricas", "cuadros-electricos", "mantenimiento-preventivo"],
  },
  {
    title: "Continuidad y mejora",
    description:
      "Líneas orientadas a continuidad operativa, ahorro y respuesta técnica ante incidencia o necesidad de control.",
    serviceSlugs: ["automatizacion-industrial", "eficiencia-energetica", "emergencias-24-7"],
  },
];

export const serviceFaqs: FaqEntry[] = [
  {
    question: "¿Podéis asumir un proyecto completo o solo una parte?",
    answer:
      "Ambas cosas. Podemos encargarnos del proyecto completo o intervenir en una parte muy concreta como cuadros, mantenimiento o urgencias.",
  },
  {
    question: "¿Trabajáis con primeras marcas de material eléctrico?",
    answer:
      "Sí. Priorizamos componentes contrastados y trazables, especialmente en cuadros, protecciones y maniobra.",
  },
  {
    question: "¿Gestionáis tanto vivienda como industria ligera?",
    answer:
      "Sí. El enfoque cambia según el uso, pero cubrimos vivienda, comercio, oficinas, comunidades y pequeña industria.",
  },
];

export const projectHighlights: HighlightCard[] = [
  {
    title: "Reformas residenciales completas",
    description:
      "Sustitución de instalación, cuadro general, circuitos y certificación final en viviendas y comunidades.",
  },
  {
    title: "Locales y entornos de atención al público",
    description:
      "Adecuación eléctrica con minimización de paradas, iluminación, protección y revisión de continuidad.",
  },
  {
    title: "Pequeña industria y talleres",
    description:
      "Cuadros, maniobra, mantenimiento preventivo y actuaciones de automatización para explotación más estable.",
  },
  {
    title: "Incidencias críticas y regularización",
    description:
      "Urgencias, correcciones de instalación y actuaciones para recuperar seguridad y orden documental.",
  },
];

export interface LocalityEntry {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** Contexto local redactado con datos generales; validar con el negocio. */
  context?: string[];
  seo: SeoEntry;
  highlights: string[];
  servicesCovered: string[];
  faqs: FaqEntry[];
  origin: ContentOrigin;
}

export const localities: LocalityEntry[] = [
  {
    slug: "vigo",
    name: "Vigo",
    eyebrow: "Cobertura · Vigo",
    title: "Instalaciones eléctricas en Vigo con base operativa local.",
    intro:
      "Electroria opera desde Vigo (Calle Alfonso XIII, 15) con cobertura prioritaria en la ciudad y su área metropolitana para instalaciones, cuadros, mantenimiento y urgencias eléctricas.",
    context: [
      "Vigo es la ciudad más poblada de Galicia y combina bloques residenciales de varias décadas, un centro comercial y hostelero muy activo y un tejido industrial ligado al puerto, la automoción y la industria naval. Esa mezcla genera encargos muy distintos: reformas de pisos, locales que abren o cambian de actividad, comunidades y naves.",
      "El clima atlántico, con humedad y lluvia frecuentes, y la cercanía al mar influyen en la elección de materiales: en garajes, exteriores y zonas costeras usamos envolventes y mecanismos con la protección adecuada para que la instalación no se degrade.",
    ],
    seo: {
      title: "Electricista en Vigo | Instalaciones eléctricas",
      description:
        "Instalaciones eléctricas, cuadros a medida, mantenimiento preventivo y urgencias 24/7 en Vigo con base operativa local y cobertura en el área metropolitana.",
      path: "/zonas/vigo",
      keywords: ["electricista vigo", "instalaciones electricas vigo", "urgencias electricas vigo"],
    },
    highlights: [
      "Respuesta prioritaria por proximidad operativa",
      "Urgencias 24/7 para averías con impacto de seguridad o servicio",
      "Vivienda, comercio, oficinas e industria ligera",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
      "emergencias-24-7",
    ],
    faqs: [
      {
        question: "¿Atendéis urgencias eléctricas en Vigo?",
        answer:
          "Sí. La respuesta en Vigo y área metropolitana es prioritaria y se organiza por criticidad de la incidencia.",
      },
      {
        question: "¿Cómo pido presupuesto para una instalación en Vigo?",
        answer:
          "Con el formulario de contacto o por teléfono. Revisamos alcance, uso y ubicación antes de preparar una propuesta cerrada.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "pontevedra",
    name: "Pontevedra",
    eyebrow: "Cobertura · Pontevedra",
    title: "Instalaciones y cuadros eléctricos en Pontevedra.",
    intro:
      "Cobertura programada en Pontevedra y su entorno para instalaciones completas, cuadros a medida, mantenimiento preventivo y proyectos definidos.",
    context: [
      "Pontevedra es la capital de la provincia: un casco histórico peatonal con edificios antiguos, una zona de servicios, comercio y oficinas, y vivienda unifamiliar repartida por el municipio. Cada entorno condiciona el recorrido de canalizaciones, los accesos y los horarios de obra.",
      "Trabajamos aquí con actuaciones programadas desde Vigo: visita previa, alcance cerrado y fecha acordada, de modo que la obra se adapta a la actividad del inmueble.",
    ],
    seo: {
      title: "Electricista en Pontevedra | Instalaciones",
      description:
        "Instalaciones eléctricas, cuadros a medida y mantenimiento en Pontevedra con actuaciones programadas y presupuesto cerrado.",
      path: "/zonas/pontevedra",
      keywords: ["electricista pontevedra", "instalaciones electricas pontevedra", "cuadros electricos pontevedra"],
    },
    highlights: [
      "Actuaciones programadas y presupuesto cerrado",
      "Cuadros a medida y mantenimiento preventivo",
      "Coordinación con obra y actividad en local",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
      "eficiencia-energetica",
    ],
    faqs: [
      {
        question: "¿Cubrís reformas eléctricas en Pontevedra?",
        answer:
          "Sí. Revisamos el alcance, el estado de la instalación y la ventana de trabajo antes de proponer plan y presupuesto.",
      },
      {
        question: "¿Atendéis urgencias en Pontevedra?",
        answer:
          "La respuesta urgente se prioriza por criticidad y disponibilidad operativa. Las actuaciones programadas se agendan con antelación.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "redondela",
    name: "Redondela",
    eyebrow: "Cobertura · Redondela",
    title: "Servicios eléctricos en Redondela.",
    intro:
      "Electroria cubre Redondela dentro del área metropolitana de Vigo para instalaciones, cuadros, mantenimiento y urgencias eléctricas.",
    context: [
      "Redondela se extiende por la ría de Vigo con núcleos costeros como Cesantes o Arcade y muchas viviendas unifamiliares y segundas residencias. Es un entorno donde la humedad y el ambiente salino afectan a cuadros, cajas y mecanismos exteriores.",
      "Al estar dentro del área metropolitana de Vigo, podemos atender tanto obras programadas como urgencias, priorizadas por criticidad.",
    ],
    seo: {
      title: "Electricista en Redondela | Instalaciones",
      description:
        "Instalaciones eléctricas, cuadros a medida y mantenimiento en Redondela con cobertura desde el área metropolitana de Vigo.",
      path: "/zonas/redondela",
      keywords: ["electricista redondela", "instalaciones electricas redondela", "cuadros electricos redondela"],
    },
    highlights: [
      "Cobertura desde el área metropolitana de Vigo",
      "Urgencias 24/7 priorizadas por criticidad",
      "Vivienda, local y pequeña industria",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
      "emergencias-24-7",
    ],
    faqs: [
      {
        question: "¿Atendéis averías urgentes en Redondela?",
        answer:
          "Sí. Priorizamos por riesgo eléctrico e impacto sobre la actividad, como en el resto del área metropolitana.",
      },
      {
        question: "¿Hacéis cuadros a medida en Redondela?",
        answer:
          "Sí. Diseñamos, fabricamos y ponemos en marcha cuadros residenciales, terciarios e industriales.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "mos",
    name: "Mos",
    eyebrow: "Cobertura · Mos",
    title: "Servicios eléctricos en Mos.",
    intro:
      "Cobertura en Mos para instalaciones eléctricas, cuadros, mantenimiento preventivo y respuesta ante incidencias.",
    context: [
      "Mos es un municipio residencial y empresarial del área metropolitana, bien comunicado con Vigo y O Porriño. Predominan las viviendas de construcción relativamente reciente y las pequeñas empresas y talleres.",
      "Por eso los encargos habituales son revisiones y ampliaciones de cuadros, adecuación de instalaciones de local y mantenimiento de pequeñas naves.",
    ],
    seo: {
      title: "Electricista en Mos | Instalaciones eléctricas",
      description:
        "Instalaciones eléctricas, cuadros y mantenimiento en Mos con cobertura desde el área metropolitana de Vigo.",
      path: "/zonas/mos",
      keywords: ["electricista mos", "instalaciones electricas mos", "mantenimiento electrico mos"],
    },
    highlights: [
      "Vivienda, comercio y talleres",
      "Mantenimiento preventivo recurrente",
      "Urgencias por criticidad",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
    ],
    faqs: [
      {
        question: "¿Cubrís Mos con la misma respuesta que Vigo?",
        answer:
          "Mos forma parte del área metropolitana donde trabajamos de forma prioritaria.",
      },
      {
        question: "¿Qué servicios ofrecéis en Mos?",
        answer:
          "Instalaciones completas, cuadros a medida, mantenimiento preventivo y respuesta ante incidencias eléctricas.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "nigran",
    name: "Nigrán",
    eyebrow: "Cobertura · Nigrán",
    title: "Servicios eléctricos en Nigrán.",
    intro:
      "Cobertura en Nigrán para instalaciones, cuadros, mantenimiento y urgencias con respuesta desde Vigo.",
    context: [
      "Nigrán combina núcleos como Panxón y la zona de Praia América, con mucha vivienda unifamiliar, segunda residencia y hostelería estacional, con un entorno costero donde la sal y la humedad aceleran el desgaste de la instalación.",
      "En viviendas de uso temporal y negocios de temporada, la revisión previa a la apertura o al verano evita averías cuando más se necesita el suministro.",
    ],
    seo: {
      title: "Electricista en Nigrán | Instalaciones",
      description:
        "Instalaciones eléctricas, cuadros a medida y mantenimiento en Nigrán con cobertura desde el área metropolitana de Vigo.",
      path: "/zonas/nigran",
      keywords: ["electricista nigran", "instalaciones electricas nigran", "urgencias electricas nigran"],
    },
    highlights: [
      "Vivienda y segunda residencia",
      "Cuadros y protecciones",
      "Urgencias 24/7 por criticidad",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "emergencias-24-7",
    ],
    faqs: [
      {
        question: "¿Atendéis reformas eléctricas en Nigrán?",
        answer:
          "Sí. Valoramos alcance, estado de la instalación y plazos antes de proponer presupuesto.",
      },
      {
        question: "¿Hacéis revisiones de cuadros en Nigrán?",
        answer:
          "Sí. Revisamos protecciones, aprietes y puntos de degradación como parte del mantenimiento preventivo.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "gondomar",
    name: "Gondomar",
    eyebrow: "Cobertura · Gondomar",
    title: "Servicios eléctricos en Gondomar.",
    intro:
      "Cobertura en Gondomar para instalaciones eléctricas, cuadros y mantenimiento con respuesta desde el área metropolitana.",
    context: [
      "Gondomar, en la comarca de Vigo, tiene núcleos dispersos, vivienda unifamiliar y un entorno más rural, donde las acometidas, las líneas y las tomas de tierra merecen una revisión cuidadosa.",
      "Atendemos desde reformas y cuadros en vivienda hasta mantenimiento de pequeños negocios, con visita previa para dimensionar bien cada trabajo.",
    ],
    seo: {
      title: "Electricista en Gondomar | Instalaciones",
      description:
        "Instalaciones eléctricas, cuadros a medida y mantenimiento en Gondomar con cobertura desde Vigo.",
      path: "/zonas/gondomar",
      keywords: ["electricista gondomar", "instalaciones electricas gondomar", "mantenimiento electrico gondomar"],
    },
    highlights: [
      "Vivienda y local comercial",
      "Cuadros y protecciones",
      "Mantenimiento preventivo",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
    ],
    faqs: [
      {
        question: "¿Cubrís Gondomar?",
        answer:
          "Sí. Gondomar está dentro de nuestra cobertura prioritaria del área metropolitana de Vigo.",
      },
      {
        question: "¿Cómo se agenda una actuación en Gondomar?",
        answer:
          "Contacta por teléfono o formulario y coordinamos visita, revisión y presupuesto.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "porrino",
    name: "Porriño",
    eyebrow: "Cobertura · Porriño",
    title: "Servicios eléctricos en Porriño.",
    intro:
      "Cobertura en Porriño para instalaciones eléctricas, cuadros, mantenimiento y automatización en entornos industriales y comerciales.",
    context: [
      "O Porriño concentra una importante actividad industrial y logística, con grandes naves y el polígono de A Granxa, además de su tradición ligada al granito. Es un entorno donde pesan los cuadros de maniobra, la potencia y la continuidad de la producción.",
      "Por ello, además de vivienda y comercio, trabajamos aquí instalaciones industriales y automatización, con atención a la seguridad y a la documentación.",
    ],
    seo: {
      title: "Electricista en Porriño | Instalaciones",
      description:
        "Instalaciones eléctricas, cuadros a medida, mantenimiento y automatización en Porriño con enfoque industrial y comercial.",
      path: "/zonas/porrino",
      keywords: ["electricista porrino", "cuadros electricos porrino", "automatizacion industrial porrino"],
    },
    highlights: [
      "Entornos industriales y comerciales",
      "Cuadros a medida y automatización",
      "Mantenimiento preventivo",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
      "automatizacion-industrial",
    ],
    faqs: [
      {
        question: "¿Trabajáis con industria en Porriño?",
        answer:
          "Sí. Cubrimos cuadros, mantenimiento y automatización para talleres y entornos industriales de la zona.",
      },
      {
        question: "¿Ofrecéis mantenimiento recurrente en Porriño?",
        answer:
          "Sí. Diseñamos planes de revisión periódica adaptados a criticidad y uso.",
      },
    ],
    origin: "existing",
  },
  {
    slug: "a-coruna",
    name: "A Coruña",
    eyebrow: "Cobertura · A Coruña",
    title: "Electricista en A Coruña: reformas, cuadros y mantenimiento.",
    intro: "Trabajos programados en A Coruña para comunidades de vecinos, oficinas, comercios y viviendas: instalaciones, cuadros, mantenimiento preventivo y revisiones.",
    context: [
      "A Coruña es la ciudad gallega con más densidad de población: mucho edificio en altura sobre una península estrecha, con bloques del Ensanche, Monte Alto o Os Mallos conviviendo con barrios más recientes. Eso significa muchas comunidades de vecinos y mucha instalación compartida, con derivaciones y cuadros de servicios generales que envejecen sin que nadie los mire.",
      "La cercanía al mar añade humedad y salitre en cuartos de contadores, garajes y cuadros de azotea. Por eso en A Coruña priorizamos el mantenimiento preventivo y la revisión de cuadros en zonas comunes, además de reformas de pisos y locales comerciales.",
      "Atendemos A Coruña como trabajo programado, con visitas agrupadas y calendario pactado. Para urgencias, llámanos y te decimos con franqueza qué plazo podemos ofrecer desde Vigo.",
    ],
    seo: {
      title: "Electricista en A Coruña | Instalaciones",
      description: "Electricista en A Coruña: mantenimiento, cuadros e instalaciones para comunidades, oficinas y comercios. Trabajos programados con presupuesto claro.",
      path: "/zonas/a-coruna",
      keywords: [
        "electricista a coruña",
        "mantenimiento electrico a coruña",
        "instalaciones electricas a coruña",
      ],
    },
    highlights: [
      "Comunidades, oficinas y comercios",
      "Mantenimiento con calendario pactado",
      "Trabajo programado, no urgencias",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "mantenimiento-preventivo",
    ],
    faqs: [
      { question: "¿Trabajáis en A Coruña de forma habitual?", answer: "Atendemos A Coruña como trabajo programado: reformas, cuadros y contratos de mantenimiento con visitas agrupadas. No es nuestra zona de respuesta inmediata." },
      { question: "¿Pueden revisar el cuadro de servicios generales de mi comunidad?", answer: "Sí. Revisamos el cuadro, las protecciones y el estado de las conexiones, y entregamos un informe con lo urgente separado de lo recomendable." },
      { question: "¿Cómo pido presupuesto desde A Coruña?", answer: "Con el formulario o por teléfono. Con unas fotos del cuadro y una descripción del trabajo podemos darte una estimación antes de desplazarnos." },
    ],
    origin: "proposed",
  },
  {
    slug: "ourense",
    name: "Ourense",
    eyebrow: "Cobertura · Ourense",
    title: "Electricista en Ourense: instalaciones y mantenimiento.",
    intro: "Instalaciones eléctricas, cuadros y mantenimiento en Ourense para vivienda, comercio y pequeña industria, con trabajos planificados y presupuesto previo.",
    context: [
      "Ourense es una ciudad de interior con un clima continental poco habitual en Galicia: veranos muy calurosos e inviernos fríos. Eso se nota en la instalación eléctrica, con picos de consumo por climatización en verano y por calefacción eléctrica en invierno que muchas viviendas antiguas no fueron diseñadas para soportar.",
      "El casco histórico y el entorno del Miño combinan edificios antiguos con zonas de crecimiento más recientes. Los encargos habituales son actualizar potencia y protecciones en viviendas, preparar locales para nuevos usos y revisar instalaciones de pequeñas empresas.",
      "Trabajamos Ourense con proyectos programados: se acuerda el alcance, se agrupan las visitas y se entrega la documentación de la obra.",
    ],
    seo: {
      title: "Electricista en Ourense | Instalaciones",
      description: "Electricista en Ourense: reformas, cuadros y mantenimiento para viviendas y negocios, con picos de climatización en mente. Presupuesto sin compromiso.",
      path: "/zonas/ourense",
      keywords: [
        "electricista ourense",
        "instalaciones electricas ourense",
        "reforma electrica ourense",
      ],
    },
    highlights: [
      "Climatización y calefacción eléctrica",
      "Casco histórico y vivienda antigua",
      "Proyectos programados",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "eficiencia-energetica",
    ],
    faqs: [
      { question: "¿Cubrís Ourense?", answer: "Sí, con trabajos programados. Concretamos alcance y fechas contigo y agrupamos visitas para que el desplazamiento no encarezca el presupuesto." },
      { question: "¿Por qué importa la potencia contratada en Ourense?", answer: "Porque en verano e invierno coinciden climatización y calefacción eléctrica con el resto de consumos. Una instalación justa de potencia o de protecciones acaba disparando el diferencial." },
      { question: "¿Podéis revisar una vivienda antes de comprarla o alquilarla?", answer: "Sí. Revisamos cuadro, circuitos y toma de tierra, y te decimos qué hay que corregir y cuánto aproximadamente costaría." },
    ],
    origin: "proposed",
  },
  {
    slug: "ferrol",
    name: "Ferrol",
    eyebrow: "Cobertura · Ferrol",
    title: "Electricista en Ferrol: cuadros e instalaciones.",
    intro: "Cuadros eléctricos, instalaciones y mantenimiento en Ferrol y su entorno para talleres, naves, comercios y viviendas, con trabajo planificado.",
    context: [
      "Ferrol es una ciudad de tradición naval e industrial, con barrios como Ferrol Vello, Esteiro, Canido o A Magdalena y un tejido de talleres, pequeñas empresas y actividad auxiliar. Esa mezcla de vivienda urbana y actividad industrial ligera hace que convivan dos tipos de demanda eléctrica muy distintos.",
      "En vivienda y comercio se repiten las reformas y la adecuación de potencia. En talleres y naves pesa más el cuadro: protecciones dimensionadas a la maquinaria, selectividad y orden para poder mantenerlo con seguridad.",
      "Trabajamos Ferrol por proyectos programados. Si necesitas un cuadro nuevo o ordenar uno existente, lo planificamos en fases para no parar tu actividad más de lo imprescindible.",
    ],
    seo: {
      title: "Electricista en Ferrol | Instalaciones",
      description: "Electricista en Ferrol: cuadros eléctricos, instalaciones y mantenimiento para talleres, naves y viviendas. Trabajo planificado y documentado.",
      path: "/zonas/ferrol",
      keywords: [
        "electricista ferrol",
        "cuadros electricos ferrol",
        "instalaciones electricas ferrol",
      ],
    },
    highlights: [
      "Talleres, naves y vivienda",
      "Cuadros dimensionados a la maquinaria",
      "Trabajo por fases",
    ],
    servicesCovered: [
      "cuadros-electricos",
      "instalaciones-electricas",
      "mantenimiento-preventivo",
    ],
    faqs: [
      { question: "¿Trabajáis en Ferrol?", answer: "Sí, con proyectos programados. Para urgencias te indicamos con claridad el plazo realista antes de comprometernos." },
      { question: "¿Hacéis cuadros para maquinaria de taller?", answer: "Sí. Diseñamos el cuadro a partir de la potencia y el tipo de maquinaria, con protecciones adecuadas y esquema para mantenerlo." },
      { question: "¿Se puede trabajar sin parar la actividad?", answer: "Normalmente sí, planificando la obra en fases y los cortes de suministro en horarios pactados." },
    ],
    origin: "proposed",
  },
  {
    slug: "santiago-de-compostela",
    name: "Santiago de Compostela",
    eyebrow: "Cobertura · Santiago de Compostela",
    title: "Electricista en Santiago de Compostela: reformas y eficiencia.",
    intro: "Instalaciones, reformas y mejoras de eficiencia energética en Santiago de Compostela para viviendas, alojamientos, locales y comunidades, con trabajo programado.",
    context: [
      "Santiago combina una Zona Vella protegida, con edificios antiguos y obras que exigen cuidado, con campus universitarios y un parque amplio de pisos de alquiler y apartamentos turísticos. Son dos realidades que piden reformas eléctricas pero con criterios distintos.",
      "En el casco histórico lo habitual son instalaciones antiguas que hay que renovar sin dañar acabados ni estructura. En los barrios de alquiler y alojamiento, la prioridad suele ser que la instalación sea segura, tenga la potencia adecuada y consuma menos.",
      "Trabajamos Santiago con proyectos programados: revisión previa, alcance cerrado y documentación al terminar.",
    ],
    seo: {
      title: "Electricista en Santiago de Compostela",
      description: "Electricista en Santiago de Compostela: reformas, instalaciones y eficiencia energética para viviendas, alojamientos y locales. Pide presupuesto.",
      path: "/zonas/santiago-de-compostela",
      keywords: [
        "electricista santiago de compostela",
        "reforma electrica santiago",
        "eficiencia energetica santiago de compostela",
      ],
    },
    highlights: [
      "Casco histórico y alquiler",
      "Alojamientos y locales",
      "Eficiencia energética",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "eficiencia-energetica",
      "cuadros-electricos",
    ],
    faqs: [
      { question: "¿Trabajáis en la Zona Vella?", answer: "Sí, con la planificación que exigen los edificios antiguos: recorridos de canalización que respeten acabados y, cuando procede, la autorización de la comunidad." },
      { question: "¿Ayudáis a bajar el consumo de un apartamento o local?", answer: "Sí. Analizamos facturas, potencia contratada y equipos, y proponemos mejoras concretas con su coste, sin prometer ahorros que no podamos justificar." },
      { question: "¿Cubrís Santiago con urgencias?", answer: "Atendemos Santiago como trabajo programado. Para urgencias te decimos desde el primer momento el plazo que podemos ofrecer." },
    ],
    origin: "proposed",
  },
  {
    slug: "cangas",
    name: "Cangas",
    eyebrow: "Cobertura · Cangas",
    title: "Electricista en Cangas: instalaciones y urgencias.",
    intro: "Instalaciones, cuadros y urgencias eléctricas en Cangas do Morrazo para viviendas, comercios y negocios de costa, con acceso por Vigo.",
    context: [
      "Cangas está en la península del Morrazo, frente a Vigo, con comunicación por carretera y por barco. Es un municipio de costa con viviendas de uso habitual, segunda residencia y comercio de temporada, donde la humedad y el salitre pasan factura a cuadros, mecanismos y exteriores.",
      "Los trabajos más frecuentes son revisiones de instalaciones tras temporales, protección de exteriores y garajes, ampliaciones de potencia en vivienda y adaptación de locales de hostelería y comercio.",
      "Trabajamos Cangas dentro de nuestra zona habitual desde Vigo, también con respuesta ante incidencias.",
    ],
    seo: {
      title: "Electricista en Cangas | Instalaciones",
      description: "Electricista en Cangas do Morrazo: instalaciones, cuadros y urgencias para viviendas y negocios de costa, con presupuesto sin compromiso.",
      path: "/zonas/cangas",
      keywords: [
        "electricista cangas",
        "electricista cangas do morrazo",
        "urgencias electricas cangas",
      ],
    },
    highlights: [
      "Costa, humedad y salitre",
      "Vivienda y hostelería",
      "Respuesta ante incidencias",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "cuadros-electricos",
      "emergencias-24-7",
    ],
    faqs: [
      { question: "¿Atendéis Cangas con rapidez?", answer: "Cangas entra en nuestra zona habitual desde Vigo. El plazo depende de la criticidad y del acceso en ese momento, y te lo indicamos al llamar." },
      { question: "¿Qué problemas eléctricos son típicos de zona de costa?", answer: "Humedad en cuadros y mecanismos, corrosión en conexiones de exterior y disparos del diferencial tras temporales. Se resuelven con protecciones adecuadas y revisiones periódicas." },
      { question: "¿Reformáis instalaciones de segunda residencia?", answer: "Sí. Revisamos el estado de la instalación antes de la temporada y corregimos lo que afecte a la seguridad." },
    ],
    origin: "proposed",
  },
  {
    slug: "moana",
    name: "Moaña",
    eyebrow: "Cobertura · Moaña",
    title: "Electricista en Moaña: instalaciones y mantenimiento.",
    intro: "Instalaciones eléctricas, cuadros y mantenimiento en Moaña para viviendas, comercios y pequeña industria del Morrazo.",
    context: [
      "Moaña es uno de los municipios más densamente poblados del Morrazo, en la ría de Vigo, con núcleo urbano compacto, vivienda de uso habitual y talleres y pequeñas empresas ligadas a la industria y a los servicios.",
      "En vivienda se repiten las reformas parciales y los aumentos de potencia. En negocio pesan más el mantenimiento y los cuadros: revisar protecciones, ordenar el cableado y dejar el cuadro documentado para quien venga después.",
      "Moaña forma parte de nuestra zona habitual desde Vigo, de modo que combinamos obras programadas con respuesta ante incidencias.",
    ],
    seo: {
      title: "Electricista en Moaña | Instalaciones",
      description: "Electricista en Moaña: instalaciones, cuadros y mantenimiento para viviendas, comercios y talleres. Presupuesto sin compromiso.",
      path: "/zonas/moana",
      keywords: [
        "electricista moaña",
        "mantenimiento electrico moaña",
        "instalaciones electricas moaña",
      ],
    },
    highlights: [
      "Vivienda y pequeña industria",
      "Mantenimiento recurrente",
      "Zona habitual desde Vigo",
    ],
    servicesCovered: [
      "instalaciones-electricas",
      "mantenimiento-preventivo",
      "cuadros-electricos",
    ],
    faqs: [
      { question: "¿Cubrís Moaña?", answer: "Sí, forma parte de nuestra zona habitual desde Vigo, tanto para obras programadas como para incidencias." },
      { question: "¿Hacéis mantenimiento para talleres y comercios?", answer: "Sí. Pactamos la frecuencia de visitas, revisamos cuadros y protecciones y entregamos un informe con lo urgente separado de lo recomendable." },
      { question: "¿Cómo me preparo para pedir presupuesto?", answer: "Con una foto del cuadro y la factura de la luz, que indica la potencia contratada, podemos orientarte antes de visitar." },
    ],
    origin: "proposed",
  },
];

export function getLocalityBySlug(
  slug: string | null | undefined
): LocalityEntry | undefined {
  return localities.find((locality) => locality.slug === slug);
}

export const infoPages: Record<string, InfoPageEntry> = {
  empresa: {
    key: "empresa",
    eyebrow: "Empresa",
    title: "Instalaciones eléctricas en Vigo con una base técnica pensada para durar.",
    intro:
      "Electroria reordena y ejecuta instalaciones eléctricas para clientes que necesitan seguridad, cumplimiento y continuidad, no solo una reparación puntual.",
    image: "/assets/images/empresa-team.webp",
    heroChips: services.map((service) => ({
      label: service.shortName,
      path: service.seo.path,
    })),
    seo: {
      title: "Electroria | Empresa de instalaciones eléctricas en Vigo",
      description:
        "Conoce a Electroria, empresa de instalaciones eléctricas en Vigo especializada en cuadros, mantenimiento, automatización y emergencias 24/7.",
      path: "/empresa",
      keywords: ["empresa instalaciones electricas vigo", "electroria", "electricistas galicia"],
    },
    highlights: [
      {
        title: "Base operativa en Vigo",
        description:
          "Atención directa desde Vigo con cobertura prioritaria en el área metropolitana y capacidad de proyecto en Galicia.",
      },
      {
        title: "Cobertura local con criterio operativo",
        description:
          "Vigo como base de respuesta prioritaria y Galicia para proyectos planificados o mantenimientos acordados.",
      },
      {
        title: "Atención directa y trato claro",
        description:
          "Sin intermediarios. El mismo equipo técnico que evalúa el trabajo es el que lo ejecuta y lo cierra con documentación.",
      },
    ],
    sections: [
      {
        title: "Qué hacemos",
        paragraphs: [
          "Trabajamos instalaciones eléctricas, cuadros a medida, mantenimiento preventivo, automatización industrial, eficiencia energética y emergencias 24/7.",
          "La prioridad no es cerrar una intervención aislada, sino dejar una instalación entendible, segura y preparada para su explotación posterior.",
        ],
      },
      {
        title: "Cómo trabajamos",
        paragraphs: [
          "Empezamos por entender el uso real de la instalación, la urgencia, la normativa aplicable y el coste de una mala decisión técnica.",
          "A partir de ahí definimos alcance, materiales, plazos y documentación necesaria para ejecutar con trazabilidad y margen de mantenimiento.",
        ],
        bullets: [
          "Diagnóstico inicial con foco en riesgo y continuidad",
          "Presupuesto y alcance sin ambigüedad operativa",
          "Ejecución coordinada y cierre documental",
        ],
      },
      {
        title: "Compromiso con la calidad de ejecución",
        paragraphs: [
          "Cada trabajo se cierra con la instalación probada, etiquetada y documentada. No entregamos trabajos a medias ni dejamos puntos sin resolver sin comunicarlo.",
          "La combinación de criterio técnico, materiales contrastados y seguimiento postventa es lo que marca la diferencia entre un trabajo que dura y uno que genera problemas recurrentes.",
        ],
        bullets: [
          "Materiales de primeras marcas trazables",
          "Cierre documental en cada intervención",
          "Acceso al equipo técnico tras la instalación si se necesita",
        ],
      },
    ],
    ctaLabel: "Solicitar presupuesto",
    ctaPath: "/contacto",
    origin: "inferred",
  },
  zonas: {
    key: "zonas",
    eyebrow: "Cobertura",
    title: "Cobertura eléctrica en Vigo y Galicia con prioridad donde el tiempo de respuesta sí importa.",
    intro:
      "Nuestra cobertura principal se concentra en Vigo y Pontevedra, con capacidad para asumir proyectos y mantenimientos en el resto de Galicia.",
    heroChips: localities.map((locality) => ({
      label: `Electricista en ${locality.name}`,
      path: locality.seo.path,
    })),
    seo: {
      title: "Cobertura de instalaciones eléctricas en Galicia",
      description:
        "Cobertura de Electroria en Vigo, Pontevedra y Galicia para instalaciones eléctricas, cuadros a medida, mantenimiento y emergencias.",
      path: "/zonas",
      keywords: ["electricistas vigo", "instalaciones electricas pontevedra", "electricistas galicia"],
    },
    highlights: [
      {
        title: "Respuesta prioritaria en Vigo",
        description:
          "Atención principal en Vigo y área metropolitana para intervenciones programadas y urgentes.",
      },
      {
        title: "Pontevedra y eje atlántico",
        description:
          "Cobertura recurrente para clientes que necesitan soporte técnico estable en el corredor atlántico.",
      },
      {
        title: "Galicia para proyectos definidos",
        description:
          "Actuaciones planificadas en el resto de Galicia cuando el alcance, la logística y la criticidad lo justifican.",
      },
    ],
    sections: [
      {
        title: "Zonas habituales",
        paragraphs: [
          "Trabajamos de forma prioritaria en Vigo, Redondela, Mos, Nigrán, Gondomar, Porriño, Pontevedra, Cangas y Moaña.",
          "También asumimos trabajos programados en A Coruña, Ferrol, Santiago de Compostela y Ourense, y en otras ubicaciones gallegas cuando el proyecto requiere una solución técnica concreta.",
        ],
        links: localities.map((locality) => ({
          label: `Electricista en ${locality.name}`,
          path: locality.seo.path,
        })),
      },
      {
        title: "Cómo priorizamos urgencias",
        paragraphs: [
          "Las emergencias se priorizan por riesgo eléctrico, impacto sobre personas, continuidad de servicio y distancia operativa.",
          "Cuando una urgencia no puede resolverse en una única visita, dejamos estabilización inicial y plan claro de cierre.",
        ],
      },
    ],
    ctaLabel: "Consultar cobertura",
    ctaPath: "/contacto",
    origin: "inferred",
  },
  proyectos: {
    key: "proyectos",
    eyebrow: "Proyectos",
    title: "Tipologías de proyecto que resolvemos con más frecuencia.",
    intro:
      "No publicamos nombres de cliente ni referencias sensibles, pero sí organizamos los escenarios de proyecto donde Electroria aporta más valor técnico.",
    heroChips: services.map((service) => ({
      label: service.shortName,
      path: service.seo.path,
    })),
    seo: {
      title: "Proyectos eléctricos habituales | Electroria",
      description:
        "Descubre las tipologías de proyecto que Electroria aborda en vivienda, comercio, industria ligera, mantenimiento y urgencias.",
      path: "/proyectos",
      keywords: ["proyectos electricos", "reforma electrica local comercial", "cuadros electricos industriales"],
    },
    highlights: projectHighlights,
    sections: [
      {
        title: "Proyectos de instalación y reforma",
        paragraphs: [
          "Ejecutamos instalaciones nuevas, ampliaciones y reformas completas cuando la instalación existente ya no ofrece seguridad, capacidad o trazabilidad suficiente.",
          "El objetivo es dejar una base ordenada para que futuras actuaciones no se conviertan en sobrecoste técnico.",
        ],
      },
      {
        title: "Proyectos de continuidad operativa",
        paragraphs: [
          "Locales, oficinas y talleres necesitan instalaciones que no fallen en momentos de mayor actividad. Ahí entran mantenimiento, cuadros reordenados y medidas de automatización.",
          "En estos casos la instalación se diseña pensando en continuidad, diagnóstico rápido y capacidad de intervención posterior.",
        ],
        bullets: [
          "Mantenimiento preventivo recurrente",
          "Sustitución o reordenación de cuadros",
          "Corrección de incidencias estructurales detectadas en urgencia",
        ],
      },
    ],
    ctaLabel: "Contarnos el proyecto",
    ctaPath: "/contacto",
    origin: "proposed",
  },
  certificaciones: {
    key: "certificaciones",
    eyebrow: "Certificaciones",
    title: "Trabajo eléctrico ejecutado con criterio normativo y documentación preparada para entrega.",
    intro:
      "La seguridad y la legalización no son un extra. Forman parte del servicio cuando una instalación se quiere explotar con garantías.",
    seo: {
      title: "Certificaciones y cumplimiento eléctrico | Electroria",
      description:
        "Instalaciones eléctricas ejecutadas con cumplimiento REBT, documentación técnica y certificación preparada para entrega y revisión.",
      path: "/certificaciones",
      keywords: ["certificado instalacion electrica", "rebt electrico", "boletin electrico galicia"],
    },
    highlights: [
      {
        title: "REBT y normativa aplicable",
        description:
          "Diseño y ejecución alineados con reglamento de baja tensión y requisitos técnicos del entorno de uso.",
      },
      {
        title: "Documentación y trazabilidad",
        description:
          "Etiquetado, recomendaciones, observaciones de cierre y documentación para explotación y mantenimiento.",
      },
      {
        title: "Materiales y componentes contrastados",
        description:
          "Selección de primeras marcas y protecciones acordes al tipo de instalación y criticidad.",
      },
    ],
    sections: [
      {
        title: "Qué dejamos preparado",
        paragraphs: [
          "Cada instalación o cuadro debe poder entenderse después de la intervención. Por eso entregamos una base documental suficiente para mantenimiento, revisión o inspección.",
        ],
        bullets: [
          "Protecciones dimensionadas y etiquetadas",
          "Identificación de circuitos y recomendaciones",
          "Certificados y documentación según alcance acordado",
        ],
      },
    ],
    ctaLabel: "Solicitar revisión técnica",
    ctaPath: "/contacto",
    origin: "inferred",
  },
  "aviso-legal": {
    key: "aviso-legal",
    eyebrow: "Legal",
    title: "Aviso legal",
    intro:
      "Esta página recoge las condiciones legales de uso del sitio web de Electroria y la identificación del titular responsable.",
    seo: {
      title: "Aviso legal",
      description:
        "Aviso legal de Electroria con identificación del titular, condiciones básicas de uso y responsabilidades sobre la web corporativa.",
      path: "/aviso-legal",
    },
    sections: [
      {
        title: "Titular del sitio",
        paragraphs: [
          `Titular visible: ${SITE_LEGAL_NAME}.`,
          `Dirección de contacto: ${SITE_ADDRESS}.`,
          `Email de contacto: ${SITE_EMAIL}. Teléfonos: ${SITE_PHONE_LABEL} y ${SITE_PHONE_ALT_LABEL}.`,
          "Datos registrales e identificación fiscal disponibles en solicitud formal a través de los canales de contacto indicados en esta página.",
        ],
      },
      {
        title: "Condiciones de uso",
        paragraphs: [
          "El acceso a esta web implica el uso responsable de sus contenidos y formularios. No se autoriza el uso del sitio para actividades ilícitas ni para intentar comprometer su seguridad.",
          "Electroria puede actualizar contenidos, estructura y servicios sin previo aviso cuando sea necesario para mantener la web operativa y correcta.",
        ],
      },
      {
        title: "Propiedad intelectual y responsabilidad",
        paragraphs: [
          "Los textos, diseños, marcas y elementos visibles del sitio pertenecen a Electroria o se usan con autorización suficiente.",
          "Electroria no se responsabiliza de interrupciones temporales derivadas de mantenimiento, ataques externos o incidencias de terceros, aunque adopta medidas razonables para reducirlas.",
        ],
      },
    ],
    ctaLabel: "Ir a contacto",
    ctaPath: "/contacto",
    origin: "proposed",
  },
  privacidad: {
    key: "privacidad",
    eyebrow: "Privacidad",
    title: "Política de privacidad",
    intro:
      "Esta política describe el tratamiento de los datos personales facilitados a través de los formularios de contacto y solicitudes comerciales de Electroria.",
    seo: {
      title: "Política de privacidad",
      description:
        "Política de privacidad de Electroria para formularios de contacto, solicitudes comerciales y tratamiento de datos.",
      path: "/privacidad",
    },
    sections: [
      {
        title: "Qué datos tratamos",
        paragraphs: [
          "Tratamos los datos facilitados por el usuario en formularios de contacto y presupuesto: nombre, email, teléfono, empresa, tipo de servicio solicitado y mensaje.",
          "También registramos datos técnicos mínimos asociados al envío, como fecha, ruta de origen o agente de usuario, para seguridad y trazabilidad operativa.",
        ],
      },
      {
        title: "Finalidad y legitimación",
        paragraphs: [
          "La finalidad principal es atender solicitudes comerciales, preparar presupuestos, gestionar seguimientos y mantener la seguridad básica de la web.",
          "La base jurídica es el consentimiento del usuario al enviar el formulario y, en su caso, el interés legítimo de Electroria en responder una solicitud iniciada por el propio usuario.",
        ],
      },
      {
        title: "Conservación y derechos",
        paragraphs: [
          "Los datos se conservan durante el tiempo necesario para atender la solicitud, realizar seguimiento comercial razonable y cumplir obligaciones legales aplicables.",
          `El usuario puede solicitar acceso, rectificación, supresión u oposición escribiendo a ${SITE_EMAIL}.`,
        ],
      },
      {
        title: "Encargados y herramientas",
        paragraphs: [
          "La web puede apoyarse en infraestructura de alojamiento, email transaccional, protección anti-spam y asistencia conversacional white-label para operar correctamente.",
          "Cuando se usen terceros, el tratamiento se limitará a la prestación técnica del servicio contratado y bajo medidas de seguridad razonables.",
        ],
      },
    ],
    ctaLabel: "Solicitar información",
    ctaPath: "/contacto",
    origin: "proposed",
  },
  cookies: {
    key: "cookies",
    eyebrow: "Cookies",
    title: "Política de cookies",
    intro:
      "Esta página describe el uso de cookies en el sitio web de Electroria y cómo puede gestionar sus preferencias de privacidad.",
    seo: {
      title: "Política de cookies",
      description:
        "Política de cookies de Electroria con detalle sobre cookies técnicas, analíticas y opciones de configuración futura.",
      path: "/cookies",
    },
    sections: [
      {
        title: "Cookies técnicas",
        paragraphs: [
          "La web puede utilizar cookies técnicas estrictamente necesarias para seguridad, equilibrio de sesión, protección anti-spam o correcta prestación del formulario y el chat corporativo.",
        ],
      },
      {
        title: "Cookies de medición",
        paragraphs: [
          "La activación de analítica o medición adicional quedará condicionada a la configuración final elegida en producción y al sistema de consentimiento que se implante.",
        ],
      },
      {
        title: "Cómo gestionar cookies",
        paragraphs: [
          "El usuario puede bloquear o eliminar cookies desde su navegador. Si se desactivan ciertas cookies técnicas, algunas funciones del sitio podrían dejar de operar correctamente.",
        ],
      },
    ],
    ctaLabel: "Volver al inicio",
    ctaPath: "/",
    origin: "proposed",
  },
};

export const contactPageFaqs: FaqEntry[] = [
  {
    question: "¿Qué necesitáis para preparar un presupuesto?",
    answer:
      "Ubicación, tipo de instalación, uso previsto, urgencia y una descripción clara del alcance o la incidencia.",
  },
  {
    question: "¿Puedo escribir por una avería urgente?",
    answer:
      "Sí, pero si la incidencia es crítica recomendamos además llamar al teléfono principal para priorizar la atención.",
  },
  {
    question: "¿Atendéis proyectos de comunidades o administradores?",
    answer:
      "Sí. Podemos valorar reformas de zonas comunes, cuadros, alumbrado y mantenimiento periódico.",
  },
];

export const contactServiceOptions = [
  "Instalaciones eléctricas completas",
  "Cuadros eléctricos a medida",
  "Mantenimiento preventivo",
  "Automatización industrial",
  "Eficiencia energética",
  "Emergencias 24/7",
  "Boletín eléctrico (CIE)",
  "Cambio de potencia",
  "Punto de recarga",
  "Revisión de instalación",
  "No lo tengo claro todavía",
];

export const contactPropertyTypes = [
  "Vivienda",
  "Local comercial",
  "Oficina",
  "Nave o taller",
  "Comunidad de vecinos",
  "Otro",
];

export const contactUrgencyOptions = [
  "Urgente / incidencia en curso",
  "Necesito presupuesto",
  "Proyecto planificado",
  "Mantenimiento o revisión",
];

export const contactBudgetRanges = [
  "Aún no lo sé",
  "Menos de 1.500 EUR",
  "1.500 - 5.000 EUR",
  "5.000 - 15.000 EUR",
  "Más de 15.000 EUR",
];

export const blogCategories: BlogCategoryEntry[] = [
  {
    slug: "cuadros-electricos",
    label: "Cuadros eléctricos",
    description:
      "Contenido técnico y comercial sobre cuadros eléctricos, componentes, normativa e instalaciones vinculadas.",
  },
  {
    slug: "reformas-y-normativa",
    label: "Reformas y normativa",
    description:
      "Guías sobre reformas de instalaciones eléctricas, boletín eléctrico, revisión de viviendas antiguas y recarga de vehículo eléctrico, con la normativa que aplica en cada caso.",
  },
  {
    slug: "mantenimiento-y-ahorro",
    label: "Mantenimiento y ahorro",
    description:
      "Mantenimiento preventivo, urgencias, protecciones que saltan y ajuste de la potencia contratada para viviendas, comunidades y negocios.",
  },
];

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeLegacySummary(value: string): string {
  return value
    .replace(/\s*\[&hellip;\]\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateReadingTimeMinutes(value: string): number {
  const wordCount = stripHtml(value)
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(3, Math.ceil(wordCount / 180));
}

function normalizeLegacyPost(raw: LegacyBlogPostRaw): BlogPostEntry {
  const categorySlug = "cuadros-electricos";
  const excerpt = normalizeLegacySummary(raw.summary);

  return {
    slug: raw.slug,
    title: raw.title,
    summary: excerpt,
    excerpt,
    category: raw.category,
    categorySlug,
    author: SITE_NAME,
    publishedAt: raw.publishedAt,
    updatedAt: raw.updatedAt,
    featuredImage: raw.featuredImage,
    contentHtml: raw.contentHtml,
    readingTimeMinutes: estimateReadingTimeMinutes(raw.contentHtml),
    seo: {
      title: raw.title,
      description: excerpt,
      path: `/blog/${raw.slug}`,
      keywords: [
        raw.title,
        "cuadros eléctricos",
        "instalaciones eléctricas",
        "electricistas en Galicia",
      ],
    },
    sourceUrl: raw.sourceUrl,
    origin: "existing",
  };
}

/** Las imágenes originales (electroria.com/wp-content) ya no existen: se usan portadas propias. */
const LEGACY_COVERS: Record<string, string> = {
  "instalacion-electrica-en-viviendas-guia-completa": "/assets/images/blog/instalacion-electrica-vivienda.webp",
  "cuadros-electricos-funcionamiento-y-componentes": "/assets/images/blog/cuadros-funcionamiento.webp",
  "cuadros-electricos-regulaciones-y-normativa": "/assets/images/blog/cuadros-normativa.webp",
};

/** Títulos SEO cortos (≤47 caracteres + marca) para los artículos migrados; el H1 conserva el título original. */
const LEGACY_SEO_TITLES: Record<string, string> = {
  "instalacion-electrica-en-viviendas-guia-completa": "Instalación eléctrica en viviendas: guía",
  "cuadros-electricos-funcionamiento-y-componentes": "Cuadros eléctricos: funcionamiento",
};

function fromEditorial(article: (typeof editorialArticles)[number]): BlogPostEntry {
  return {
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    excerpt: article.summary,
    category: article.category,
    categorySlug: article.categorySlug,
    author: SITE_NAME,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    featuredImage: article.featuredImage,
    contentHtml: article.contentHtml,
    readingTimeMinutes: estimateReadingTimeMinutes(article.contentHtml),
    seo: {
      title: article.seoTitle,
      description: article.seoDescription,
      path: `/blog/${article.slug}`,
      keywords: article.keywords,
    },
    sourceUrl: "",
    origin: "proposed",
  };
}

/** Todos los artículos publicados (editoriales + migrados), del más reciente al más antiguo. */
export const legacyBlogPosts: BlogPostEntry[] = [
  ...editorialArticles.map(fromEditorial),
  ...(rawLegacyBlogPosts as LegacyBlogPostRaw[]).map((raw) =>
    normalizeLegacyPost({
      ...raw,
      featuredImage: LEGACY_COVERS[raw.slug] ?? raw.featuredImage,
      contentHtml: extendLegacyHtml(raw.slug, raw.contentHtml),
      updatedAt: LEGACY_COVERS[raw.slug] && raw.slug !== "instalacion-electrica-en-viviendas-guia-completa" ? "2026-12-04T09:00:00" : raw.updatedAt,
    })
  ).map((post) => ({
    ...post,
    seo: { ...post.seo, title: LEGACY_SEO_TITLES[post.slug] ?? post.seo.title },
  })),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getServiceBySlug(slug: string | null | undefined): ServiceEntry | undefined {
  return services.find((service) => service.slug === slug);
}

export function getInfoPageByKey(key: string | null | undefined): InfoPageEntry | undefined {
  if (!key) {
    return undefined;
  }

  return infoPages[key];
}

export function getBlogPostBySlug(slug: string | null | undefined): BlogPostEntry | undefined {
  return legacyBlogPosts.find((post) => post.slug === slug);
}

export function getBlogCategoryBySlug(
  slug: string | null | undefined
): BlogCategoryEntry | undefined {
  return blogCategories.find((category) => category.slug === slug);
}

export function getBlogPostsByCategory(slug: string | null | undefined): BlogPostEntry[] {
  return legacyBlogPosts.filter((post) => post.categorySlug === slug);
}

export const blogListIntro = {
  title: "Blog de Electroria",
  description:
    "Artículos técnicos y comerciales sobre instalaciones eléctricas, cuadros, normativa, mantenimiento y ahorro energético.",
};

export const legacyRedirects: LegacyRedirectEntry[] = [
  { from: "/instalaciones-electricas/", to: "/servicios/instalaciones-electricas", statusCode: 301 },
  { from: "/diseno-de-cuadros-electricos/", to: "/servicios", statusCode: 301 },
  { from: "/cuadros-electricos-galicia/", to: "/empresa", statusCode: 301 },
  { from: "/cuadros-electricos/", to: "/servicios/cuadros-electricos", statusCode: 301 },
  {
    from: "/instalacion-electrica-en-viviendas-guia-completa/",
    to: "/blog/instalacion-electrica-en-viviendas-guia-completa",
    statusCode: 301,
  },
  {
    from: "/cuadros-electricos-funcionamiento-y-componentes/",
    to: "/blog/cuadros-electricos-funcionamiento-y-componentes",
    statusCode: 301,
  },
  {
    from: "/cuadros-electricos-regulaciones-y-normativa/",
    to: "/blog/cuadros-electricos-regulaciones-y-normativa",
    statusCode: 301,
  },
  { from: "/category/cuadros-electricos/", to: "/blog/categoria/cuadros-electricos", statusCode: 301 },
  { from: "/mantenimiento/", to: "/servicios/mantenimiento-preventivo", statusCode: 301 },
  { from: "/automatizacion-industrial/", to: "/servicios/automatizacion-industrial", statusCode: 301 },
  { from: "/eficiencia-energetica/", to: "/servicios/eficiencia-energetica", statusCode: 301 },
  { from: "/emergencias-24-7/", to: "/servicios/emergencias-24-7", statusCode: 301 },
  { from: "/nosotros/", to: "/empresa", statusCode: 301 },
  { from: "/zonas-servicio/", to: "/zonas", statusCode: 301 },
  { from: "/politica-privacidad/", to: "/privacidad", statusCode: 301 },
];

export const goneRoutes = [
  "/area-cliente",
  "/clientes/cuenta",
  "/clientes/facturas",
  "/clientes/consumo",
  "/servicios/suministro",
  "/servicios/tarifas",
  "/servicios/renovable",
  "/sostenibilidad",
  "/empleo",
];

export const publicStaticPaths = [
  "/",
  "/servicios",
  "/empresa",
  "/zonas",
  "/proyectos",
  "/certificaciones",
  "/blog",
  ...blogCategories.map((category) => `/blog/categoria/${category.slug}`),
  "/contacto",
  "/boletin-electrico",
  "/calculadora-potencia",
  "/herramientas",
  "/calculadora-consumo-electrodomesticos",
  "/calculadora-carga-coche-electrico",
  "/necesito-boletin-electrico",
  "/calculadora-ahorro-led-comunidad",
  "/administradores-de-fincas",
  "/punto-de-recarga",
  "/revision-instalacion-electrica-vivienda",
  "/aviso-legal",
  "/privacidad",
  "/cookies",
  ...services.map((service) => service.seo.path),
  ...localities.map((locality) => locality.seo.path),
  ...localLandings.map((entry) => entry.seo.path),
  ...legacyBlogPosts.map((post) => post.seo.path),
];

export function buildBreadcrumbItems(
  entries: Array<{ name: string; path: string }>
): Array<{ name: string; path: string }> {
  return entries;
}
