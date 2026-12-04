import type { ContentOrigin, FaqEntry, SeoEntry } from "./site-content";

/**
 * Páginas servicio × zona. Solo existen donde hay contenido propio y distinto:
 * no se generan por plantilla para el resto de combinaciones (evita páginas puerta).
 * El contexto local está redactado con datos generales del territorio y debe
 * validarse con el negocio (origin: "proposed") antes de añadir cifras o proyectos reales.
 */
export interface LocalLandingEntry {
  serviceSlug: string;
  localitySlug: string;
  seo: SeoEntry;
  h1: string;
  intro: string[];
  scenarios: Array<{ title: string; text: string }>;
  scope: string[];
  compliance: string[];
  /** Qué hace variar el presupuesto en esta zona y servicio (sin cifras no medidas). */
  budgetFactors?: string[];
  /** Qué conviene tener preparado antes de la visita o la llamada. */
  beforeVisit?: string[];
  faqs: FaqEntry[];
  /** "draft": no se enruta, no entra en el sitemap y devuelve 404 hasta pasar la puerta de calidad. */
  status?: "published" | "draft";
  origin: ContentOrigin;
}

const landingPath = (service: string, locality: string): string =>
  `/servicios/${service}/${locality}`;

const allLandings: LocalLandingEntry[] = [
  // ───────────────────────────── VIGO ─────────────────────────────
  {
    serviceSlug: "instalaciones-electricas",
    localitySlug: "vigo",
    seo: {
      title: "Instalación eléctrica en Vigo: reformas y obra",
      description:
        "Instalaciones y reformas eléctricas en Vigo para pisos, locales y casas: revisión previa, cuadro etiquetado, pruebas y certificado. Pide presupuesto.",
      path: landingPath("instalaciones-electricas", "vigo"),
      keywords: [
        "instalacion electrica vigo",
        "reforma electrica piso vigo",
        "electricista vigo presupuesto",
      ],
    },
    h1: "Instalaciones eléctricas en Vigo: obra nueva y reformas",
    intro: [
      "Vigo concentra buena parte del parque de viviendas de Galicia, con bloques construidos entre los años 60 y 80 en barrios como Coia, Teis o Navia y edificios históricos en el Casco Vello. Muchas de esas instalaciones conservan cableado, derivaciones y cuadros pensados para un consumo muy inferior al de hoy.",
      "En Electroria hacemos instalaciones nuevas y reformas eléctricas en Vigo para vivienda, local comercial y oficina. Partimos de una revisión previa del estado real de la instalación y de la potencia que necesitas, y cerramos la obra con pruebas, cuadro etiquetado y la documentación para legalizarla.",
    ],
    scenarios: [
      {
        title: "Reforma de un piso antiguo",
        text: "En pisos de bloques de décadas pasadas es habitual encontrar circuitos compartidos, secciones de cable ajustadas, falta de toma de tierra o cuadros sin diferenciales adecuados. Se sustituye por circuitos independientes según el grado de electrificación, con protecciones dimensionadas para cada uno.",
      },
      {
        title: "Local comercial nuevo o cambio de actividad",
        text: "Antes de abrir hay que revisar potencia, alumbrado de emergencia y protecciones. Planificamos la obra por fases para que el local esté cerrado el menor tiempo posible.",
      },
      {
        title: "Vivienda unifamiliar o rehabilitación en el área metropolitana",
        text: "En casas y rehabilitaciones conviene aprovechar la obra para dejar canalizaciones preparadas para un cargador de vehículo eléctrico, automatización básica o una futura ampliación.",
      },
      {
        title: "Humedad y ambiente salino",
        text: "La cercanía al mar y la humedad de la ría aceleran la corrosión en cajas, regletas y mecanismos de garajes, trasteros o exteriores. Elegimos material con el grado de protección IP adecuado a cada zona.",
      },
    ],
    scope: [
      "Revisión previa de la instalación, la potencia necesaria y el estado de la toma de tierra",
      "Cuadro general con protecciones por circuito: diferenciales, magnetotérmicos y protección contra sobretensiones cuando aplica",
      "Canalización y cableado nuevos con la sección que corresponde a cada circuito",
      "Mecanismos, puntos de luz y tomas según el uso de cada estancia",
      "Pruebas de aislamiento y continuidad, etiquetado del cuadro y entrega de documentación",
    ],
    compliance: [
      "La instalación se ejecuta conforme al Reglamento Electrotécnico de Baja Tensión (Real Decreto 842/2002) y sus instrucciones técnicas; en vivienda, sobre todo la ITC-BT-25.",
      "Al terminar se emite el certificado de instalación eléctrica para su tramitación ante el órgano competente de la Xunta de Galicia, necesario para dar de alta o modificar el suministro con la distribuidora.",
    ],
    budgetFactors: [
      "Superficie y número de circuitos: un piso de tres habitaciones y un local diáfano no se presupuestan igual.",
      "Estado de la canalización: si los tubos existentes sirven se reaprovechan; si no, hay que abrir rozas y reponer acabados.",
      "Potencia a contratar y necesidad de actualizar la derivación individual o la acometida con la distribuidora.",
      "Mecanismos y acabados elegidos, que en reformas con decoración cuidada pesan más de lo que se espera.",
    ],
    beforeVisit: [
      "Una foto del cuadro actual abierto y de la última factura de luz, donde figura la potencia contratada.",
      "Planos o un croquis del piso, si los tienes, y una idea de dónde irán cocina, baños y climatización.",
      "Si el edificio es antiguo, si hay acceso a la derivación individual desde el portal o el garaje.",
    ],
    faqs: [
      {
        question: "¿Cuánto tarda una reforma eléctrica de un piso en Vigo?",
        answer:
          "Tras la visita previa te damos un plazo concreto. Depende de la superficie, de la canalización existente y de si hay que abrir rozas.",
      },
      {
        question: "¿Hace falta cambiar toda la instalación si el piso es antiguo?",
        answer:
          "No siempre. Se revisa el estado real: si los circuitos, las secciones y la toma de tierra son correctos, se puede actuar solo en el cuadro o en zonas concretas. Si no cumplen, se propone la sustitución completa.",
      },
      {
        question: "¿Dejáis la instalación preparada para un cargador de coche eléctrico?",
        answer:
          "Sí, si nos lo indicas en la visita previa. Valoramos la potencia disponible y dejamos canalización y protección preparadas conforme a la ITC-BT-52.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "cuadros-electricos",
    localitySlug: "vigo",
    seo: {
      title: "Cuadros eléctricos en Vigo: a medida y reformas",
      description:
        "Cuadros eléctricos en Vigo: sustitución en vivienda, cuadros para locales, talleres y naves, con aparamenta de primeras marcas y etiquetado completo.",
      path: landingPath("cuadros-electricos", "vigo"),
      keywords: [
        "cuadros electricos vigo",
        "cambiar cuadro electrico vigo",
        "cuadros electricos a medida vigo",
      ],
    },
    h1: "Cuadros eléctricos en Vigo: a medida, ampliaciones y sustitución",
    intro: [
      "El cuadro eléctrico es el punto donde se decide la seguridad de toda la instalación. En Vigo atendemos desde viviendas con un cuadro antiguo de fusibles o sin diferenciales hasta locales, talleres y naves del entorno industrial de la ciudad, ligado al puerto, la automoción y la industria naval, que necesitan cuadros de distribución y maniobra más exigentes.",
      "Diseñamos, montamos y etiquetamos cuadros eléctricos a medida y reformamos los existentes: ampliamos circuitos, sustituimos protecciones obsoletas y dejamos el esquema actualizado para que cualquier técnico pueda trabajar sobre él después.",
    ],
    scenarios: [
      {
        title: "Sustitución del cuadro de una vivienda",
        text: "Un cuadro con fusibles, sin diferencial o con protecciones mezcladas es motivo habitual de cambio. Se sustituye por un cuadro con circuitos separados y protección adecuada, y se aprovecha para etiquetar cada línea.",
      },
      {
        title: "Ampliación en local, taller o pequeña nave",
        text: "Al incorporar nueva maquinaria, climatización o cámaras frigoríficas el cuadro existente suele quedarse corto. Revisamos la carga real y ampliamos o sustituimos con el reparto de potencia correcto.",
      },
      {
        title: "Cuadros de maniobra y distribución en industria ligera",
        text: "Para líneas de producción, bombas o ventilación montamos cuadros con protecciones de motor, contactores y selectividad, según el esquema acordado.",
      },
      {
        title: "Armarios en ambientes húmedos o salinos",
        text: "En garajes, zonas costeras y naves cercanas al mar se elige envolvente y aparamenta con la protección IP necesaria para evitar corrosión y falsos disparos.",
      },
    ],
    scope: [
      "Toma de datos de la instalación y de las cargas que alimenta el cuadro",
      "Esquema unifilar y selección de aparamenta de Schneider, ABB, Siemens o equivalentes",
      "Montaje y cableado con identificación de cada circuito y cable",
      "Pruebas funcionales y de aislamiento antes de la puesta en servicio",
      "Entrega del esquema actualizado y etiquetado visible en el propio cuadro",
    ],
    compliance: [
      "Los dispositivos generales de mando y protección se rigen por la ITC-BT-17 y la protección contra sobretensiones por la ITC-BT-23 del REBT.",
      "En cuadros industriales y de maniobra se tiene en cuenta la norma de conjuntos de aparamenta UNE-EN 61439, además de la documentación de cada fabricante.",
    ],
    budgetFactors: [
      "Número de circuitos y de módulos del cuadro, y si se reserva espacio para ampliar más adelante.",
      "Gama y fabricante de la aparamenta: protecciones básicas o con supervisión, sobretensiones o telemando.",
      "Envolvente que exige el entorno: un armario estanco para un garaje o una nave cercana al mar cuesta más que uno de empotrar en una vivienda.",
      "Trabajo asociado: ordenar o rehacer cableado antiguo, o regularizar una instalación sin certificado.",
    ],
    beforeVisit: [
      "Una foto del cuadro con las protecciones a la vista, solo si puedes hacerla sin riesgo.",
      "Lista de los equipos de potencia que funcionan a la vez: climatización, horno, maquinaria, cámaras.",
      "Horario en el que se puede cortar el suministro sin afectar a vecinos ni a la actividad.",
    ],
    faqs: [
      {
        question: "¿Cuándo conviene cambiar el cuadro eléctrico?",
        answer:
          "Cuando salta con frecuencia, tiene fusibles, no dispone de diferencial, se ha ampliado la potencia o hay calentamientos en las protecciones. Una revisión previa confirma si basta con actuar sobre una parte o hace falta un cuadro nuevo.",
      },
      {
        question: "¿Se puede cambiar un cuadro sin dejar el local sin luz todo el día?",
        answer:
          "Planificamos el corte por fases y en el horario que acordemos, de forma que el tiempo sin suministro sea el imprescindible.",
      },
      {
        question: "¿Qué marcas de aparamenta utilizáis?",
        answer:
          "Priorizamos fabricantes contrastados como Schneider, ABB o Siemens, o equivalentes de calidad y trazabilidad similar, según el proyecto.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "mantenimiento-preventivo",
    localitySlug: "vigo",
    seo: {
      title: "Mantenimiento eléctrico en Vigo: revisiones",
      description:
        "Mantenimiento eléctrico preventivo en Vigo para comunidades, locales, oficinas y naves: revisiones periódicas, informe y plan de actuación.",
      path: landingPath("mantenimiento-preventivo", "vigo"),
      keywords: [
        "mantenimiento electrico vigo",
        "revision instalacion electrica vigo",
        "mantenimiento electrico comunidades vigo",
      ],
    },
    h1: "Mantenimiento eléctrico preventivo en Vigo",
    intro: [
      "Una instalación eléctrica no avisa antes de fallar: los calentamientos, los empalmes sueltos y las protecciones degradadas se detectan revisando, no esperando a la avería. En una ciudad con tanta actividad comercial, hostelera e industrial como Vigo, un corte inesperado se traduce directamente en pérdidas.",
      "Hacemos revisiones periódicas de instalaciones eléctricas en Vigo para comunidades de propietarios, locales, oficinas y naves. Cada visita termina con un informe claro de lo que está bien, lo que conviene corregir y con qué prioridad.",
    ],
    scenarios: [
      {
        title: "Comunidades de propietarios",
        text: "Garajes, zonas comunes, alumbrado de escaleras, bombas y ascensores dependen de un cuadro general que casi nadie revisa. Un plan periódico evita sorpresas y facilita justificar actuaciones en junta.",
      },
      {
        title: "Hostelería y comercio",
        text: "Cámaras, hornos, climatización y TPV dependen del suministro. Revisamos cuadros, protecciones y estado de la línea antes de temporada alta o de una apertura.",
      },
      {
        title: "Naves y talleres",
        text: "Motores, compresores y cuadros de maniobra trabajan mucho y se calientan. Detectamos conexiones flojas y desequilibrios antes de que paren la producción.",
      },
      {
        title: "Instalaciones con inspección periódica obligatoria",
        text: "Algunos locales y actividades deben pasar inspecciones de un organismo de control. Preparamos la instalación para que la inspección sea una formalidad.",
      },
    ],
    scope: [
      "Inspección visual de cuadros, canalizaciones, mecanismos y puntos críticos",
      "Comprobación de diferenciales, protecciones y estado de la toma de tierra",
      "Revisión de calentamientos y apriete de conexiones; termografía cuando el caso lo justifica",
      "Informe con hallazgos clasificados por prioridad",
      "Calendario de revisiones adaptado al uso de la instalación",
    ],
    compliance: [
      "Según la ITC-BT-05 del REBT, algunas instalaciones, como ciertos locales de pública concurrencia o industrias de determinada potencia, deben pasar inspecciones periódicas por un organismo de control. Te indicamos si te afecta.",
      "Las correcciones derivadas de una revisión se ejecutan conforme al REBT y quedan documentadas.",
    ],
    budgetFactors: [
      "Tamaño y número de cuadros y zonas a revisar: una comunidad con garaje y ascensores no es un local de ochenta metros.",
      "Frecuencia pactada de las visitas y si incluyen termografía en los cuadros principales.",
      "Accesibilidad: cuadros en cuartos cerrados o con horarios restringidos de acceso.",
      "Correcciones previsibles: el informe separa lo que es revisión de lo que sería reparación, para que lo valores por separado.",
    ],
    beforeVisit: [
      "Esquemas o certificados de la instalación, si existen, y el último informe de inspección.",
      "Una persona de contacto con llaves de los cuartos de contadores y de cuadros.",
      "Incidencias recientes: disparos, olores, luces que parpadean o equipos que fallan.",
      "Si el edificio tiene garaje, ascensores o bombas de achique, indícalo: son los consumos que más condicionan el calendario de revisiones.",
    ],
    faqs: [
      {
        question: "¿Cada cuánto hay que revisar una instalación eléctrica?",
        answer:
          "Depende del uso. En comunidades y locales suele plantearse una revisión anual; en industria o instalaciones críticas puede ser más frecuente. Lo acordamos tras una primera visita.",
      },
      {
        question: "¿Qué recibo después de una revisión?",
        answer:
          "Un informe con el estado de la instalación, los problemas detectados, su prioridad y una propuesta de actuación con presupuesto si hace falta corregir algo.",
      },
      {
        question: "¿Mantenimiento preventivo y correctivo es lo mismo?",
        answer:
          "No. El preventivo son revisiones planificadas para evitar averías; el correctivo es la reparación cuando ya ha ocurrido. Podemos combinarlos en un mismo plan.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "emergencias-24-7",
    localitySlug: "vigo",
    seo: {
      title: "Electricista urgente en Vigo 24 h",
      description:
        "Electricista urgente en Vigo, también noches y fines de semana: cortes de luz, diferencial que salta, olor a quemado y averías en locales. Llama ahora.",
      path: landingPath("emergencias-24-7", "vigo"),
      keywords: [
        "electricista urgente vigo",
        "electricista 24 horas vigo",
        "urgencias electricas vigo",
      ],
    },
    h1: "Electricista de urgencias en Vigo, 24 horas",
    intro: [
      "Una avería eléctrica rara vez llega en buen momento. Atendemos urgencias eléctricas en Vigo y su área metropolitana, también fuera de horario, priorizando según el riesgo para las personas y el impacto sobre la actividad.",
      "Nuestro objetivo en una urgencia es doble: dejar la instalación en condiciones seguras y restablecer el suministro cuando sea posible hacerlo sin riesgo. Después, si hace falta una reparación definitiva, te explicamos qué es y lo programamos.",
    ],
    scenarios: [
      {
        title: "Se va la luz en parte de la vivienda o el local",
        text: "Un diferencial o magnetotérmico que salta y no se puede rearmar indica un fallo de aislamiento o un cortocircuito. Localizamos el circuito afectado y lo aislamos para recuperar el resto del suministro.",
      },
      {
        title: "Olor a quemado, chispas o calentamiento en el cuadro",
        text: "Es una situación de riesgo. Corta el suministro general si puedes hacerlo con seguridad y llámanos: revisamos conexiones, protecciones y el origen del calentamiento.",
      },
      {
        title: "Avería que afecta a la actividad de un negocio",
        text: "Cámaras frigoríficas, climatización o sistemas de cobro parados cuestan dinero cada hora. Priorizamos restablecer lo crítico y planificar el resto.",
      },
      {
        title: "Humedad o agua en cuadros y mecanismos tras un temporal",
        text: "Con la lluvia de Galicia es frecuente la entrada de agua en exteriores, garajes y arquetas. Aseguramos la zona y secamos o sustituimos lo afectado.",
      },
    ],
    scope: [
      "Diagnóstico en el lugar y localización del circuito o elemento averiado",
      "Aislamiento de la zona afectada y recuperación del servicio cuando es seguro",
      "Reparación inmediata si el material está disponible, o provisional hasta la definitiva",
      "Parte de intervención con lo realizado y las recomendaciones posteriores",
    ],
    compliance: [
      "Mientras llega el técnico: no toques un cuadro mojado, no uses agua sobre equipos eléctricos y desconecta el general solo si puedes hacerlo con seguridad.",
      "Las reparaciones se ejecutan conforme al REBT y, si afectan a la instalación de forma sustancial, quedan documentadas.",
    ],
    budgetFactors: [
      "Franja horaria y criticidad: una avería nocturna con riesgo se trata distinto a una incidencia que se puede concertar.",
      "Materiales que haya que sustituir en el momento, como protecciones o tramos de cable.",
      "Si la reparación definitiva se resuelve en la misma visita o requiere una segunda.",
      "Siempre que es seguro esperar, se explica el problema y su coste antes de reparar.",
    ],
    beforeVisit: [
      "Dónde está el cuadro general y si el diferencial salta al rearmarlo.",
      "Qué dejó de funcionar y cuándo empezó: tras una tormenta, al conectar un equipo o de forma intermitente.",
      "Si hay olor a quemado, humedad o chispas, dilo al empezar la llamada para priorizar la intervención.",
    ],
    faqs: [
      {
        question: "¿Atendéis noches y fines de semana en Vigo?",
        answer:
          "Sí, el servicio de urgencias funciona las 24 horas. La respuesta se prioriza por criticidad: riesgo para las personas y continuidad de la actividad.",
      },
      {
        question: "¿Se repara todo en la primera visita?",
        answer:
          "Cuando el material está disponible y es seguro hacerlo, sí. Si no, aseguramos la instalación y programamos la reparación definitiva.",
      },
      {
        question: "¿Qué hago mientras llega el electricista?",
        answer:
          "Aléjate del cuadro si hay humedad o humo, desconecta el interruptor general solo si es seguro, no uses agua y evita conectar equipos al circuito afectado.",
      },
    ],
    origin: "proposed",
  },

  // ─────────────────────────── PONTEVEDRA ───────────────────────────
  {
    serviceSlug: "instalaciones-electricas",
    localitySlug: "pontevedra",
    seo: {
      title: "Instalación eléctrica en Pontevedra: reformas",
      description:
        "Instalaciones y reformas eléctricas en Pontevedra: casco histórico, locales y vivienda unifamiliar. Visita previa, presupuesto cerrado y certificado.",
      path: landingPath("instalaciones-electricas", "pontevedra"),
      keywords: [
        "instalacion electrica pontevedra",
        "reforma electrica pontevedra",
        "electricista pontevedra presupuesto",
      ],
    },
    h1: "Instalaciones eléctricas en Pontevedra: obra nueva y reformas",
    intro: [
      "Pontevedra combina un casco histórico de edificios antiguos y zona peatonal con barrios residenciales y vivienda unifamiliar repartida por todo el municipio. Cada tipo de inmueble pide una forma distinta de planificar la instalación eléctrica.",
      "Prestamos el servicio en Pontevedra como cobertura programada desde Vigo: agendamos una visita previa, definimos el alcance con presupuesto cerrado y ejecutamos la obra en la ventana de trabajo acordada, con pruebas, etiquetado y certificado final.",
    ],
    scenarios: [
      {
        title: "Rehabilitación en el casco histórico",
        text: "Los muros gruesos de piedra y las estructuras antiguas limitan las rozas y el paso de canalizaciones. Estudiamos el recorrido antes de empezar para minimizar el impacto sobre el edificio y respetar los condicionantes de la rehabilitación.",
      },
      {
        title: "Local comercial u hostelería en zona peatonal",
        text: "El acceso restringido y los horarios de carga condicionan la obra. Planificamos suministros y trabajos por fases para no interferir con la actividad de la calle.",
      },
      {
        title: "Vivienda unifamiliar fuera del núcleo urbano",
        text: "En casas dispersas conviene revisar con cuidado la acometida, la toma de tierra y el dimensionado, y dejar preparada la instalación para ampliaciones como cargador de vehículo eléctrico.",
      },
      {
        title: "Oficinas y consultas profesionales",
        text: "Puestos de trabajo, servidores y climatización exigen circuitos bien repartidos y protección frente a sobretensiones para evitar paradas.",
      },
    ],
    scope: [
      "Visita previa para revisar el estado real de la instalación y las necesidades de potencia",
      "Cuadro general y circuitos independientes con protecciones adecuadas",
      "Canalizaciones y cableado adaptados al tipo de inmueble",
      "Mecanismos, iluminación y tomas según el uso",
      "Pruebas finales, cuadro etiquetado y documentación entregada",
    ],
    compliance: [
      "La instalación se ejecuta conforme al REBT (Real Decreto 842/2002) y sus ITC; las reformas de vivienda se rigen sobre todo por la ITC-BT-25.",
      "El certificado de instalación eléctrica se tramita ante el órgano competente de la Xunta de Galicia para formalizar altas y modificaciones de suministro.",
    ],
    budgetFactors: [
      "Tipo de inmueble: piedra y estructura antigua del casco histórico frente a obra más reciente.",
      "Recorrido de canalizaciones y si se pueden hacer rozas o hay que ir por superficie.",
      "Ventana de trabajo y desplazamiento: al ser cobertura programada, agrupamos visitas y fases para optimizar las salidas.",
      "Potencia y acometida en viviendas dispersas, donde a veces hay que revisar la línea hasta el contador.",
    ],
    beforeVisit: [
      "Fotos del cuadro actual y de las zonas con problemas, y la factura de la última luz.",
      "En el casco histórico, si el inmueble tiene protección o la comunidad exige autorización para las obras.",
      "Fecha objetivo y franjas en las que se puede trabajar, según los horarios del local o de los vecinos.",
    ],
    faqs: [
      {
        question: "¿Os desplazáis a Pontevedra para presupuestar?",
        answer:
          "Sí. La visita previa se agenda con antelación, ya que en Pontevedra trabajamos como cobertura programada desde Vigo.",
      },
      {
        question: "¿Se puede reformar la instalación de un edificio del casco histórico?",
        answer:
          "Sí, pero requiere estudiar el recorrido de canalizaciones y, en algunos casos, coordinarse con los condicionantes de rehabilitación del inmueble. Lo valoramos en la visita.",
      },
      {
        question: "¿El presupuesto es cerrado?",
        answer:
          "Tras la revisión inicial definimos el alcance y entregamos un presupuesto detallado. Si surge algún cambio durante la obra, se acuerda antes de ejecutarlo.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "cuadros-electricos",
    localitySlug: "pontevedra",
    seo: {
      title: "Cuadros eléctricos en Pontevedra: a medida",
      description:
        "Cuadros eléctricos en Pontevedra: sustitución en vivienda, ampliaciones y cuadros a medida para locales, oficinas y naves, con etiquetado y esquema.",
      path: landingPath("cuadros-electricos", "pontevedra"),
      keywords: [
        "cuadros electricos pontevedra",
        "cambiar cuadro electrico pontevedra",
        "cuadro electrico a medida pontevedra",
      ],
    },
    h1: "Cuadros eléctricos en Pontevedra: a medida y sustitución",
    intro: [
      "En Pontevedra, el cuadro eléctrico de muchas viviendas del centro y de locales con décadas de uso sigue siendo el original, con protecciones que ya no responden a los consumos actuales. Sustituirlo o ampliarlo es una de las actuaciones con mejor relación entre coste y seguridad.",
      "Montamos cuadros eléctricos a medida y reformamos los existentes en Pontevedra y su entorno, con aparamenta de fabricantes contrastados, etiquetado de cada circuito y esquema actualizado, para que cualquier intervención futura sea sencilla.",
    ],
    scenarios: [
      {
        title: "Cuadro original en viviendas del centro",
        text: "Cuadros con fusibles o sin protección diferencial adecuada se sustituyen por un conjunto moderno con circuitos separados y protecciones dimensionadas.",
      },
      {
        title: "Ampliación en oficinas, clínicas y comercios",
        text: "Al sumar equipos, climatización o nuevos puestos, el cuadro necesita reparto de carga y reserva de espacio. Lo rediseñamos para que la ampliación sea ordenada.",
      },
      {
        title: "Cuadros para talleres y naves del entorno",
        text: "Para maquinaria y bombas montamos cuadros de distribución y maniobra con protecciones de motor y selectividad según el esquema definido.",
      },
      {
        title: "Cuadro nuevo en una vivienda unifamiliar o reforma integral",
        text: "Cuando se reforma toda la instalación, el cuadro se diseña desde cero según los circuitos previstos y con reserva para el futuro.",
      },
    ],
    scope: [
      "Toma de datos de cargas y de la instalación existente",
      "Esquema unifilar y selección de aparamenta",
      "Montaje, cableado y etiquetado de cada circuito",
      "Pruebas funcionales y de aislamiento",
      "Entrega de esquema actualizado y etiquetado visible en el cuadro",
    ],
    compliance: [
      "Los dispositivos generales de mando y protección se rigen por la ITC-BT-17 del REBT, y la protección contra sobretensiones por la ITC-BT-23.",
      "En cuadros industriales se considera la norma UNE-EN 61439 para conjuntos de aparamenta de baja tensión.",
    ],
    budgetFactors: [
      "Circuitos y reserva: cuantos más circuitos y espacio libre se prevean, más módulos hacen falta.",
      "Aparamenta elegida, desde gama básica hasta equipos con supervisión.",
      "Estado del cableado que llega al cuadro: si se puede reaprovechar o conviene rehacerlo.",
      "Si hace falta regularizar o actualizar la instalación para que el cuadro nuevo tenga sentido.",
    ],
    beforeVisit: [
      "Foto del cuadro actual y de las placas de características de los equipos más potentes.",
      "Potencia contratada y si se prevé ampliarla: cargador, climatización o maquinaria.",
      "Ventana para el corte de suministro y a quién avisar si es una comunidad.",
      "Si el local o la vivienda está en una zona con humedad o salitre, cuéntalo: condiciona el grado de protección de la envolvente y los materiales que recomendamos para el cuadro nuevo.",
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta cambiar un cuadro eléctrico?",
        answer:
          "Depende del número de circuitos, la aparamenta elegida y el estado del resto de la instalación. Tras una visita previa entregamos un presupuesto detallado, sin cifras genéricas que no encajen en tu caso.",
      },
      {
        question: "¿Se puede ampliar el cuadro existente en lugar de cambiarlo?",
        answer:
          "A veces sí, si el cuadro tiene espacio y las protecciones están en buen estado. Se valora en la revisión y se recomienda lo más sensato para cada caso.",
      },
      {
        question: "¿Entregáis el esquema del cuadro?",
        answer:
          "Sí. Cada cuadro se entrega con su esquema actualizado y los circuitos etiquetados.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "mantenimiento-preventivo",
    localitySlug: "pontevedra",
    seo: {
      title: "Mantenimiento eléctrico en Pontevedra",
      description:
        "Mantenimiento eléctrico preventivo en Pontevedra para comunidades, oficinas, comercios y naves: revisiones periódicas con informe y plan de actuación.",
      path: landingPath("mantenimiento-preventivo", "pontevedra"),
      keywords: [
        "mantenimiento electrico pontevedra",
        "revision instalacion electrica pontevedra",
        "mantenimiento electrico comunidades pontevedra",
      ],
    },
    h1: "Mantenimiento eléctrico preventivo en Pontevedra",
    intro: [
      "Revisar la instalación antes de que falle es más barato y más seguro que repararla después. En Pontevedra hay mucho inmueble con instalaciones de décadas, desde comunidades del centro hasta oficinas, consultas y comercios que no pueden permitirse parar.",
      "Planificamos revisiones periódicas de instalaciones eléctricas en Pontevedra, con visitas programadas, informe de resultados y un plan para corregir lo detectado en el orden que importa.",
    ],
    scenarios: [
      {
        title: "Comunidades de propietarios",
        text: "Revisión de cuadro general, garaje, alumbrado y bombas, con informe que se puede presentar en junta para justificar actuaciones.",
      },
      {
        title: "Oficinas, consultas y servicios profesionales",
        text: "Comprobamos protecciones, tomas de tierra y cuadros para asegurar la continuidad del trabajo diario y proteger los equipos.",
      },
      {
        title: "Comercio y hostelería",
        text: "Revisamos cuadros, alumbrado y circuitos de climatización y frío antes de las temporadas de mayor actividad.",
      },
      {
        title: "Naves y talleres del entorno",
        text: "Controlamos calentamientos, conexiones y cuadros de maniobra para evitar paradas de producción.",
      },
    ],
    scope: [
      "Inspección visual de cuadros, canalizaciones y mecanismos",
      "Comprobación de diferenciales, protecciones y toma de tierra",
      "Revisión de conexiones y calentamientos; termografía cuando se justifica",
      "Informe de hallazgos con prioridad de actuación",
      "Calendario de visitas según el uso de la instalación",
    ],
    compliance: [
      "La ITC-BT-05 del REBT establece inspecciones periódicas por organismo de control para determinadas instalaciones, como algunos locales de pública concurrencia o industrias de cierta potencia. Te indicamos si afecta a tu caso.",
      "Las correcciones se ejecutan conforme al REBT y quedan documentadas.",
    ],
    budgetFactors: [
      "Número de cuadros, plantas, zonas comunes o locales a revisar, y si hay maquinaria o equipos críticos.",
      "Frecuencia de visitas pactada, anual o semestral, y si se incluye termografía en los cuadros principales.",
      "Accesibilidad de los cuadros y horarios en los que se puede intervenir, sobre todo en oficinas y comercios con actividad continua.",
      "Correcciones detectadas: el informe separa la revisión de las reparaciones para que decidas con presupuesto aparte.",
    ],
    beforeVisit: [
      "Esquemas, certificados o informes de inspecciones anteriores, si existen.",
      "Una persona de contacto y acceso a los cuartos de contadores y de cuadros.",
      "Historial reciente de incidencias: disparos, calentamientos, cortes o equipos que fallan.",
      "Si gestionas varios locales o comunidades en Pontevedra y alrededores, indícalo: podemos agrupar las revisiones en una misma ruta y repartir el coste de la visita.",
      "Dinos qué equipos no pueden quedarse sin servicio ni un momento, como cámaras frigoríficas, servidores o bombas, para planificar las revisiones fuera de su horario crítico.",
      "Si la instalación supera los veinte años o se ha ampliado por partes sin esquema, la primera visita incluye un levantamiento de circuitos que luego sirve de base para todas las siguientes.",
    ],
    faqs: [
      {
        question: "¿Hacéis contratos de mantenimiento periódico en Pontevedra?",
        answer:
          "Sí. Definimos la frecuencia de visitas y el alcance según el uso del inmueble y lo dejamos por escrito.",
      },
      {
        question: "¿Qué pasa si la revisión detecta problemas?",
        answer:
          "Se te entrega un informe con su prioridad. Las correcciones urgentes se señalan primero y puedes pedirnos presupuesto para ejecutarlas.",
      },
      {
        question: "¿La revisión sustituye a la inspección de un organismo de control?",
        answer:
          "No. Sirve para preparar la instalación y llegar a la inspección en buen estado, pero la inspección oficial la realiza un organismo de control autorizado.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "eficiencia-energetica",
    localitySlug: "pontevedra",
    seo: {
      title: "Eficiencia energética en Pontevedra: auditoría",
      description:
        "Eficiencia energética eléctrica en Pontevedra: auditoría básica de consumo, mejora de iluminación y reparto de cargas para comercios, oficinas y naves.",
      path: landingPath("eficiencia-energetica", "pontevedra"),
      keywords: [
        "eficiencia energetica pontevedra",
        "auditoria energetica electrica pontevedra",
        "ahorro electrico empresas pontevedra",
      ],
    },
    h1: "Eficiencia energética eléctrica en Pontevedra",
    intro: [
      "Gastar menos electricidad no empieza comprando equipos nuevos, sino midiendo dónde y cuándo se consume. En comercios, oficinas y naves de Pontevedra, una revisión del consumo suele mostrar mejoras posibles en iluminación, reparto de cargas y potencia contratada.",
      "Hacemos una auditoría básica de la instalación y del consumo, y proponemos mejoras por orden de impacto. No prometemos ahorros concretos antes de medir: te presentamos lo que encontramos y lo que tendría sentido cambiar.",
    ],
    scenarios: [
      {
        title: "Iluminación de comercios y oficinas",
        text: "La iluminación suele ser una de las primeras mejoras: sustituir luminarias, zonificar encendidos y ajustar niveles de luz al uso real de cada espacio.",
      },
      {
        title: "Potencia contratada y reparto de cargas",
        text: "Revisamos si la potencia contratada se ajusta al uso y si el reparto entre fases y circuitos es equilibrado.",
      },
      {
        title: "Naves con consumo industrial",
        text: "Detectamos cargas que funcionan sin necesidad, arranques simultáneos y oportunidades de control para reducir el consumo y las puntas.",
      },
      {
        title: "Preparar la instalación para autoconsumo o recarga",
        text: "Antes de añadir paneles solares o puntos de recarga, comprobamos que cuadro y línea soportan la nueva carga con seguridad.",
      },
    ],
    scope: [
      "Auditoría básica de la instalación y de los patrones de consumo",
      "Medición de cargas en los circuitos relevantes",
      "Propuesta de mejoras en iluminación, protecciones y reparto de carga",
      "Estimación del orden de impacto de cada mejora, sin cifras no medidas",
      "Ejecución de las mejoras aprobadas",
    ],
    compliance: [
      "Todo cambio en iluminación, cuadros o reparto de carga respeta el REBT y sus instrucciones técnicas.",
      "Los cambios de potencia contratada se tramitan con la comercializadora o distribuidora; te orientamos sobre qué conviene solicitar.",
    ],
    budgetFactors: [
      "Tamaño y horario de uso: una nave que trabaja por turnos no se audita como una oficina de jornada partida.",
      "Instrumentación necesaria: medir con analizador durante varios días o bastar con una lectura puntual.",
      "Alcance de la mejora: ajustar potencia y horarios es distinto a sustituir iluminación o reordenar cuadros.",
      "Estado de la instalación: algunas mejoras exigen corregir antes el reparto de cargas o las protecciones.",
    ],
    beforeVisit: [
      "Facturas de electricidad de los últimos meses, con potencia contratada y tarifa.",
      "Horarios de uso y listado de los equipos de mayor consumo.",
      "Planos o una descripción de los espacios y de la iluminación actual.",
      "Si ya tienes paneles solares, bomba de calor o un punto de recarga, indícalo: el análisis tiene que repartir esos consumos y no solo los de iluminación y climatización.",
      "Cuéntanos si hay picos de consumo conocidos, por ejemplo al arrancar maquinaria o al abrir el local, porque ahí suele estar el mayor margen de ahorro en potencia contratada.",
    ],
    faqs: [
      {
        question: "¿Cuánto se puede ahorrar con una auditoría energética?",
        answer:
          "No damos porcentajes antes de medir, porque dependen de cada instalación. La auditoría identifica las mejoras de mayor impacto para que decidas con datos.",
      },
      {
        question: "¿Hace falta cambiar equipos para mejorar la eficiencia?",
        answer:
          "No siempre. Muchas mejoras son de ajuste: potencia contratada, horarios, zonificación de iluminación y reparto de cargas. Los cambios de equipos se proponen solo si compensan.",
      },
      {
        question: "¿Podéis preparar la instalación para placas solares o un cargador?",
        answer:
          "Sí. Revisamos la capacidad de cuadro y línea y dejamos preparada la instalación para esas cargas.",
      },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "mantenimiento-preventivo",
    localitySlug: "a-coruna",
    seo: {
      title: "Mantenimiento eléctrico en A Coruña",
      description:
        "Mantenimiento eléctrico preventivo en A Coruña para comunidades, oficinas y comercios: revisión de cuadros, termografía e informe. Pide presupuesto.",
      path: landingPath("mantenimiento-preventivo", "a-coruna"),
      keywords: [
        "mantenimiento electrico a coruña",
        "revision electrica comunidad a coruña",
        "electricista comunidades a coruña",
      ],
    },
    h1: "Mantenimiento eléctrico preventivo en A Coruña",
    intro: [
      "En A Coruña la edificación en altura y la proximidad del mar hacen que muchas instalaciones de servicios generales envejezcan sin que nadie las revise: cuartos de contadores con humedad, derivaciones antiguas, cuadros de garaje y azotea con conexiones flojas por el paso del tiempo.",
      "Ofrecemos mantenimiento eléctrico preventivo en A Coruña para comunidades de vecinos, oficinas y comercios. Pactamos una frecuencia de visitas, revisamos cuadros y protecciones y te entregamos un informe que separa lo urgente de lo recomendable para que decidas con presupuesto.",
    ],
    scenarios: [
      { title: "Comunidad con garaje y ascensor", text: "El cuadro de servicios generales alimenta ascensor, alumbrado de escalera, garaje y bombas. Revisamos apriete de conexiones, estado de protecciones y consumo de cada línea antes de que una avería deje a los vecinos sin servicio." },
      { title: "Oficina que no puede parar", text: "Un despacho o una oficina del centro depende de que no salte el diferencial en horario de trabajo. Detectamos calentamientos y circuitos sobrecargados con una revisión planificada fuera de horas punta." },
      { title: "Local con humedad y salitre", text: "En planta baja y cerca del mar la corrosión ataca bornes y mecanismos. La revisión incluye limpieza, apriete y sustitución de lo deteriorado." },
      { title: "Edificio con cuadros antiguos", text: "Si el cuadro no tiene esquema ni etiquetado, cualquier intervención posterior es lenta y arriesgada. Lo documentamos para que el siguiente mantenimiento sea ágil." },
    ],
    scope: [
      "Inspección visual y comprobación de cuadros generales y secundarios",
      "Apriete de conexiones y comprobación de protecciones y diferenciales",
      "Termografía en los cuadros principales cuando se pacta en la visita",
      "Informe con prioridades y presupuesto aparte de lo que haya que corregir",
    ],
    compliance: [
      "El REBT y sus instrucciones técnicas obligan a mantener las instalaciones en condiciones seguras; el mantenimiento documentado ayuda a demostrarlo ante una comunidad, un seguro o una inspección.",
      "Cada visita deja un informe firmado con lo revisado, lo corregido y lo pendiente, para que el administrador de la finca pueda archivarlo.",
    ],
    budgetFactors: [
      "Número de cuadros, plantas y zonas comunes que haya que revisar.",
      "Frecuencia de las visitas: semestral o anual, según el uso y la antigüedad.",
      "Si se incluye termografía en los cuadros principales o solo revisión visual.",
      "Accesibilidad de los cuartos: llaves, horarios y necesidad de coordinar con el administrador.",
    ],
    beforeVisit: [
      "Quién tiene las llaves de los cuartos de contadores y del cuadro de garaje y azotea.",
      "Si existe algún esquema o informe previo, aunque sea antiguo.",
      "Incidencias recientes: disparos, apagones parciales o ruidos en el cuadro.",
      "Si el administrador necesita un informe en formato concreto para presentarlo en junta.",
    ],
    faqs: [
      { question: "¿Podéis encargaros del mantenimiento de una comunidad de vecinos en A Coruña?", answer: "Sí. Pactamos frecuencia y alcance, revisamos los cuadros de servicios generales y entregamos un informe con lo urgente separado de lo recomendable." },
      { question: "¿Cada cuánto conviene revisar los cuadros comunes?", answer: "Depende de la antigüedad y el uso. Lo habitual es una revisión anual y, en edificios con ascensor, garaje o bombas, semestral." },
      { question: "¿Trabajáis en A Coruña de forma recurrente?", answer: "Atendemos A Coruña como trabajo programado, con visitas agrupadas. Para urgencias te indicamos antes el plazo realista." },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "instalaciones-electricas",
    localitySlug: "ourense",
    seo: {
      title: "Instalación eléctrica en Ourense: reformas",
      description:
        "Reformas e instalaciones eléctricas en Ourense para viviendas y locales, pensadas para picos de climatización y calefacción. Presupuesto sin compromiso.",
      path: landingPath("instalaciones-electricas", "ourense"),
      keywords: [
        "instalacion electrica ourense",
        "reforma electrica piso ourense",
        "electricista ourense presupuesto",
      ],
    },
    h1: "Instalaciones eléctricas en Ourense: reformas y obra nueva",
    intro: [
      "Ourense tiene un clima continental con veranos muy calurosos e inviernos fríos, y eso condiciona la instalación eléctrica más que en la costa. Los aparatos de aire acondicionado en verano y la calefacción eléctrica en invierno suman picos de consumo que muchas instalaciones antiguas no soportan sin disparos.",
      "Hacemos instalaciones nuevas y reformas eléctricas en Ourense para viviendas, locales y pequeñas oficinas. Empezamos por medir lo que tienes y lo que vas a necesitar, y terminamos con pruebas, cuadro etiquetado y documentación para la legalización.",
    ],
    scenarios: [
      { title: "Piso del casco o del Ensanche con instalación original", text: "Se encuentran circuitos compartidos, secciones justas y protecciones insuficientes. Se reparte en circuitos independientes con diferenciales adecuados y se comprueba la toma de tierra." },
      { title: "Vivienda que añade aire acondicionado o calefacción", text: "Antes de instalar los equipos hay que comprobar que la línea, el cuadro y la potencia contratada aguantan la carga. Si no, se amplía lo necesario antes de conectar." },
      { title: "Local que cambia de actividad", text: "Hostelería o comercio nuevo exigen revisar potencia, alumbrado de emergencia y protecciones. Planificamos las fases para acortar el cierre." },
      { title: "Casa unifamiliar a las afueras", text: "En viviendas dispersas conviene revisar la línea de acometida, la puesta a tierra y las protecciones frente a sobretensiones." },
    ],
    scope: [
      "Visita previa con medición de la potencia y revisión del cuadro existente",
      "Propuesta de circuitos y protecciones según el uso real de la vivienda o el local",
      "Ejecución con canalización ordenada y cuadro etiquetado",
      "Pruebas finales y entrega de la documentación para la legalización",
    ],
    compliance: [
      "Las instalaciones nuevas o con modificación sustancial se ejecutan conforme al REBT y se documentan para su legalización cuando corresponde.",
      "Si se aumenta la potencia contratada, te indicamos los pasos con la distribuidora y la documentación que tienes que presentar.",
    ],
    budgetFactors: [
      "Superficie y número de circuitos: un piso pequeño y una casa grande no se presupuestan igual.",
      "Si la canalización existente sirve o hay que abrir rozas y reponer acabados.",
      "Potencia que vas a necesitar con climatización o calefacción eléctrica incluidas.",
      "Mecanismos y acabados elegidos para la reforma.",
      "Si hay que coordinar con la comunidad o la distribuidora para ampliar la potencia o la acometida.",
    ],
    beforeVisit: [
      "Una foto del cuadro abierto y la última factura de la luz con la potencia contratada.",
      "Qué equipos vas a añadir: aire acondicionado, placa de inducción, calefacción eléctrica.",
      "Si el edificio es antiguo, si se puede acceder a la derivación individual desde el portal.",
      "Si el piso tiene calefacción eléctrica por acumuladores o radiadores, anota cuántos y de qué potencia, porque condicionan el reparto de circuitos.",
    ],
    faqs: [
      { question: "¿Cuánta potencia necesito en Ourense si pongo aire acondicionado y calefacción eléctrica?", answer: "Depende de la suma de equipos que funcionen a la vez. Lo calculamos en la visita y, si hace falta, te indicamos cómo ampliar la potencia contratada." },
      { question: "¿Se puede reformar la instalación sin dejar la casa sin luz muchos días?", answer: "Normalmente sí. Se planifica por fases y los cortes se limitan a las horas necesarias para cambiar cuadro y circuitos." },
      { question: "¿Entregáis algún documento al terminar?", answer: "Sí: cuadro etiquetado, resultado de las pruebas y la documentación necesaria para la legalización cuando corresponde." },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "cuadros-electricos",
    localitySlug: "ferrol",
    seo: {
      title: "Cuadros eléctricos en Ferrol a medida",
      description:
        "Cuadros eléctricos a medida en Ferrol para talleres, naves y comercios: protecciones dimensionadas, esquema y etiquetado. Pide presupuesto.",
      path: landingPath("cuadros-electricos", "ferrol"),
      keywords: [
        "cuadros electricos ferrol",
        "cuadro electrico taller ferrol",
        "electricista industrial ferrol",
      ],
    },
    h1: "Cuadros eléctricos a medida en Ferrol para talleres y naves",
    intro: [
      "Ferrol tiene una larga tradición naval e industrial, y alrededor de esa actividad hay talleres, pequeñas empresas y almacenes cuya maquinaria exige un cuadro eléctrico bien dimensionado. Un cuadro pensado para otro uso o ampliado a base de parches acaba siendo el punto débil de la instalación.",
      "Diseñamos y montamos cuadros eléctricos a medida en Ferrol y su entorno. Partimos de la maquinaria y los consumos reales, dimensionamos protecciones y selectividad, y entregamos el cuadro con esquema y etiquetado para que cualquier técnico pueda mantenerlo.",
    ],
    scenarios: [
      { title: "Taller que amplía maquinaria", text: "Cada máquina nueva suma potencia y arranques. Revisamos si el cuadro actual lo soporta y, si no, lo ampliamos o lo sustituimos con protecciones adecuadas a cada línea." },
      { title: "Nave con cuadro heredado y sin esquema", text: "Es habitual encontrar cuadros con cableado enmarañado y sin identificar. Los ordenamos, etiquetamos y documentamos para reducir el riesgo y el tiempo de cualquier avería futura." },
      { title: "Comercio o local en Ferrol Vello o Esteiro", text: "En locales más pequeños el reto es el espacio: montamos cuadros compactos con reserva para ampliar y todas las líneas identificadas." },
      { title: "Instalación con paradas costosas", text: "Cuando cada hora de parada cuesta dinero, planificamos el cambio por fases y cortes cortos pactados contigo." },
    ],
    scope: [
      "Levantamiento de cargas y maquinaria para dimensionar el cuadro",
      "Diseño del esquema unifilar con protecciones y selectividad",
      "Montaje con envolvente adecuada al entorno y reserva de espacio",
      "Pruebas, etiquetado completo y entrega del esquema actualizado",
    ],
    compliance: [
      "El cuadro se diseña y monta conforme al REBT y a las normas aplicables, con protecciones contra sobrecargas, cortocircuitos y contactos indirectos.",
      "Entregamos esquema, características de los equipos y resultado de las pruebas, para legalizar o ampliar la instalación sin partir de cero.",
    ],
    budgetFactors: [
      "Número de circuitos y módulos del cuadro y espacio de reserva que se prevea.",
      "Gama de la aparamenta: protecciones básicas o con supervisión y telemando.",
      "Envolvente exigida por el entorno, por ejemplo polvo o humedad de nave cercana al mar.",
      "Trabajo asociado: rehacer cableado antiguo o ajustarse a un paro de producción corto.",
      "Documentación que necesites entregar a tu seguro, a tu asesoría o a un técnico externo al terminar la obra.",
    ],
    beforeVisit: [
      "Listado de máquinas con su potencia y la forma en que arrancan.",
      "Una foto del cuadro actual y de las placas de características de los equipos principales.",
      "Ventana en la que se puede cortar el suministro y quién tiene que autorizarlo.",
      "Si hay equipos con arranque a tensión reducida o variadores, indícalo: cambian el criterio de protecciones y el espacio en el cuadro.",
    ],
    faqs: [
      { question: "¿Montáis cuadros para maquinaria de taller en Ferrol?", answer: "Sí. Diseñamos el cuadro a partir de la potencia y los arranques reales de la maquinaria y entregamos esquema y etiquetado." },
      { question: "¿Qué diferencia hay entre ampliar un cuadro y sustituirlo?", answer: "Ampliar sirve si hay espacio y la aparamenta aguanta la carga. Si el cuadro está al límite o es muy antiguo, sustituirlo suele ser más seguro y más barato a medio plazo." },
      { question: "¿Se puede cambiar el cuadro sin parar la actividad?", answer: "Se planifica por fases y los cortes se limitan al tiempo imprescindible, pactados contigo con antelación." },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "eficiencia-energetica",
    localitySlug: "santiago-de-compostela",
    seo: {
      title: "Eficiencia energética en Santiago",
      description:
        "Eficiencia energética en Santiago de Compostela: análisis de consumo, potencia e iluminación para viviendas, alojamientos y locales. Pide presupuesto.",
      path: landingPath("eficiencia-energetica", "santiago-de-compostela"),
      keywords: [
        "eficiencia energetica santiago de compostela",
        "ahorro luz apartamento turistico santiago",
        "auditoria electrica santiago",
      ],
    },
    h1: "Eficiencia energética en Santiago de Compostela",
    intro: [
      "Santiago combina edificios antiguos de la Zona Vella, pisos de alquiler pensados para estudiantes y apartamentos turísticos. En todos ellos la factura de la luz sube por las mismas razones: potencia contratada mal ajustada, iluminación poco eficiente y equipos que consumen sin que nadie lo vigile.",
      "Analizamos el consumo eléctrico en Santiago de Compostela y proponemos mejoras concretas, con su coste y su plazo de retorno estimado, sin prometer ahorros que no podamos justificar con tus propias facturas.",
    ],
    scenarios: [
      { title: "Apartamento turístico con picos de consumo", text: "La ocupación irregular hace que una potencia contratada fija quede grande en meses vacíos y justa en los llenos. Revisamos facturas y uso para ajustar potencia y reorganizar circuitos." },
      { title: "Piso de estudiantes con calefacción eléctrica", text: "Radiadores eléctricos y electrodomésticos antiguos disparan la factura. Identificamos los mayores consumos y planteamos alternativas viables." },
      { title: "Local en el Ensanche con iluminación antigua", text: "Cambiar a iluminación eficiente con regulación puede reducir bastante el consumo, siempre que la instalación y los cuadros lo permitan." },
      { title: "Edificio histórico con instalación original", text: "Mejorar la eficiencia sin tocar acabados obliga a elegir bien dónde actuar: cuadro, circuitos y puntos de mayor consumo." },
    ],
    scope: [
      "Revisión de facturas, potencia contratada y tarifa",
      "Medición del consumo por circuitos cuando hace falta analizar picos",
      "Propuesta priorizada de mejoras con coste y retorno estimado",
      "Ejecución de lo acordado y comprobación posterior en factura",
    ],
    compliance: [
      "Las mejoras eléctricas se ejecutan conforme al REBT. Si se modifica la instalación de forma sustancial, se documenta para su legalización.",
      "No prometemos porcentajes de ahorro cerrados: la propuesta se basa en tus datos de consumo y se verifica después con las facturas.",
    ],
    budgetFactors: [
      "Tamaño y número de espacios a analizar, desde un apartamento hasta un edificio de varias viviendas.",
      "Si basta con revisar facturas y potencia o hace falta medir con analizador durante varios días.",
      "Alcance de la mejora: ajustar potencia y horarios, cambiar iluminación o reordenar circuitos.",
      "Estado previo de la instalación: a veces hay que corregir protecciones antes de optimizar.",
      "Número de inmuebles: analizar varios apartamentos a la vez abarata la visita por unidad.",
    ],
    beforeVisit: [
      "Facturas de los últimos meses con potencia contratada y tarifa.",
      "Listado de equipos de mayor consumo y horarios de uso.",
      "Si el inmueble está en zona protegida, qué limitaciones de obra se aplican.",
      "Si gestionas varios apartamentos, un resumen mensual de ocupación para cruzarlo con las facturas y localizar los meses en que sobra potencia.",
      "Contrato actual de suministro y comercializadora, por si conviene revisar también la tarifa.",
    ],
    faqs: [
      { question: "¿Cuánto se puede ahorrar en la factura de la luz?", answer: "Depende de cada caso. Lo estimamos con tus facturas y el análisis de consumo, y lo contrastamos después con las facturas posteriores a la mejora." },
      { question: "¿Podéis revisar la potencia contratada de un apartamento turístico?", answer: "Sí. Estudiamos el patrón de ocupación y los picos de consumo y te decimos si conviene reducir, mantener o ampliar la potencia." },
      { question: "¿Trabajáis en la Zona Vella de Santiago?", answer: "Sí, con la planificación que exigen los edificios antiguos y, cuando procede, la autorización de la comunidad." },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "emergencias-24-7",
    localitySlug: "cangas",
    seo: {
      title: "Electricista urgente en Cangas 24 h",
      description:
        "Electricista urgente en Cangas do Morrazo: diferencial que salta, cortes de luz y averías por humedad o temporal. Llama y te decimos el plazo real.",
      path: landingPath("emergencias-24-7", "cangas"),
      keywords: [
        "electricista urgente cangas",
        "urgencias electricas cangas do morrazo",
        "electricista 24 horas cangas",
      ],
    },
    h1: "Electricista de urgencias en Cangas do Morrazo",
    intro: [
      "Cangas está en la costa del Morrazo y su instalación eléctrica sufre más que la de zonas de interior: humedad, salitre y temporales hacen saltar diferenciales y deterioran conexiones en cuadros y exteriores. Cuando eso ocurre, lo primero es saber a qué plazo vas a tener a alguien en casa.",
      "Atendemos urgencias eléctricas en Cangas desde Vigo, dentro de nuestra zona habitual. Priorizamos según el riesgo para las personas y el impacto sobre la actividad, y te decimos con claridad el plazo realista cuando llamas, incluida la conexión por carretera o por barco.",
    ],
    scenarios: [
      { title: "Se va la luz tras un temporal", text: "El agua entra por exteriores, arquetas y garajes. Localizamos el circuito afectado, lo aislamos para recuperar el resto del suministro y secamos o sustituimos lo dañado." },
      { title: "Diferencial que salta de forma repetida", text: "Suele indicar una fuga a tierra por humedad en un aparato, una toma exterior o un tramo de cable. Lo buscamos de forma sistemática en lugar de rearmar sin más." },
      { title: "Avería en local de hostelería en temporada alta", text: "Cuando el negocio depende de neveras, cocina y cobro, priorizamos restablecer lo crítico y dejar el resto planificado." },
      { title: "Segunda vivienda que lleva meses cerrada", text: "Al abrirla se descubren cuadros con óxido, mecanismos húmedos y conexiones flojas. Hacemos una revisión de seguridad antes de volver a conectar todo." },
    ],
    scope: [
      "Llegada con material de protección habitual para humedad: bornes, cinta autovulcanizante y protecciones de repuesto",
      "Búsqueda ordenada de la fuga: se desconectan circuitos uno a uno hasta aislar el que provoca el disparo",
      "Secado o sustitución de la toma, luminaria o conexión afectada y comprobación de aislamiento",
      "Informe breve con la causa, lo reparado y lo que conviene proteger antes del siguiente temporal",
    ],
    compliance: [
      "En exteriores, garajes y cuartos húmedos el REBT exige grados de protección adecuados; si la reparación lo requiere, se sustituye el elemento por otro con la protección correcta.",
      "Hasta que llegue el técnico, no entres en un garaje inundado con el cuadro conectado y no manipules tomas mojadas. Si hay agua en el suelo junto al cuadro, desconecta el general solo desde un punto seco.",
    ],
    budgetFactors: [
      "Distancia y acceso en el momento de la llamada, por carretera o en barco desde Vigo.",
      "Cuánto daño haya causado la humedad: secar unos bornes cuesta menos que sustituir un tramo de cable.",
      "Si el negocio está en temporada y necesita recuperar neveras o cobro antes que lo demás.",
      "Si conviene dejar protegida la zona para el próximo temporal, con un presupuesto aparte.",
    ],
    beforeVisit: [
      "Dónde está el cuadro general y si el diferencial vuelve a saltar al rearmarlo.",
      "Qué dejó de funcionar y cuándo: tras la lluvia, al conectar un aparato o de forma intermitente.",
      "Si hay olor a quemado, humedad o chispas, dilo al empezar la llamada.",
      "Si has desconectado algo antes de llamar, indícalo para no repetir pruebas.",
      "Si el problema se repite siempre con lluvia o con viento del sur, es una pista valiosa para localizar la entrada de humedad.",
    ],
    faqs: [
      { question: "¿Cuánto tardáis en llegar a Cangas?", answer: "Depende de la criticidad y del acceso en ese momento. Cangas está dentro de nuestra zona habitual y al llamar te damos el plazo real." },
      { question: "¿Por qué salta el diferencial cuando llueve?", answer: "Normalmente entra humedad en una toma exterior, una luminaria o una conexión. Se localiza el circuito y se corrige o protege." },
      { question: "¿Atendéis fines de semana y noches?", answer: "Sí, el servicio de urgencias funciona las 24 horas y se prioriza por riesgo y por impacto en la actividad." },
    ],
    origin: "proposed",
  },
  {
    serviceSlug: "mantenimiento-preventivo",
    localitySlug: "moana",
    seo: {
      title: "Mantenimiento eléctrico en Moaña",
      description:
        "Mantenimiento eléctrico preventivo en Moaña para talleres, comercios y pequeñas empresas: revisión de cuadros e informe. Pide presupuesto sin compromiso.",
      path: landingPath("mantenimiento-preventivo", "moana"),
      keywords: [
        "mantenimiento electrico moaña",
        "revision electrica taller moaña",
        "electricista empresas moaña",
      ],
    },
    h1: "Mantenimiento eléctrico preventivo en Moaña para talleres y comercios",
    intro: [
      "Moaña tiene un núcleo urbano compacto en la ría de Vigo, con comercio local, talleres y pequeñas empresas que comparten calle con la vivienda. En esas instalaciones lo habitual es que el cuadro se haya ido ampliando con el tiempo, sin revisión periódica y con poca documentación.",
      "Hacemos mantenimiento eléctrico preventivo en Moaña con visitas a una frecuencia pactada: revisión de cuadros, apriete de conexiones y comprobación de protecciones, con un informe que separa lo urgente de lo recomendable.",
    ],
    scenarios: [
      { title: "Taller con maquinaria en uso diario", text: "El arranque repetido de motores y la polvareda acaban aflojando conexiones y calentando bornes. Revisamos y apretamos antes de que una parada inesperada detenga la producción." },
      { title: "Comercio con cuadro compartido con vivienda", text: "Es frecuente que local y vivienda comparten derivación y protecciones. Verificamos que cada uso tenga su protección y su potencia." },
      { title: "Pequeña empresa que ha crecido por fases", text: "Cada ampliación se suma al cuadro anterior sin revisar el conjunto. Ordenamos, etiquetamos y comprobamos que las protecciones siguen siendo adecuadas." },
      { title: "Negocio cercano a la costa", text: "La humedad deteriora mecanismos y cuadros de exterior. La visita incluye revisión de envolventes, juntas y conexiones expuestas." },
    ],
    scope: [
      "Inspección de cuadros y comprobación de protecciones y diferenciales",
      "Apriete de conexiones y limpieza de cuadros y bornes",
      "Revisión de la puesta a tierra y de las líneas de mayor carga",
      "Informe con prioridades y presupuesto aparte de lo que haya que corregir",
    ],
    compliance: [
      "Mantener la instalación en condiciones seguras es una obligación del titular conforme al REBT; un informe periódico sirve como constancia ante un seguro o una inspección.",
      "Cada visita se documenta con lo revisado, lo corregido y lo que queda pendiente, con fecha y firma del técnico.",
    ],
    budgetFactors: [
      "Número de cuadros y de circuitos de mayor carga a revisar.",
      "Frecuencia pactada: trimestral, semestral o anual.",
      "Si la visita incluye medición y termografía o solo revisión visual y apriete.",
      "Horario en el que se puede intervenir sin parar la actividad.",
      "Estado de partida: un cuadro sin esquema ni etiquetado lleva más tiempo de revisión la primera vez, aunque las siguientes visitas serán mucho más rápidas.",
      "Si hay más de un establecimiento o nave a revisar en el mismo viaje, se agrupan y se reparte el desplazamiento.",
    ],
    beforeVisit: [
      "Una foto del cuadro y, si existe, el último informe de revisión.",
      "Listado de maquinaria o equipos críticos que no pueden quedarse sin suministro.",
      "Horario de actividad para planificar la visita fuera de horas punta.",
      "Si tu negocio comparte cuadro o contador con una vivienda, indícalo desde el principio para planificar la revisión separando ambos usos.",
      "Incidencias de los últimos meses: disparos, calentamientos o equipos que han fallado, aunque ya se resolvieran.",
    ],
    faqs: [
      { question: "¿Hacéis mantenimiento a talleres en Moaña?", answer: "Sí. Pactamos la frecuencia y revisamos cuadros, protecciones y puesta a tierra, con informe tras cada visita." },
      { question: "¿Cada cuánto debería revisar el cuadro de mi negocio?", answer: "Lo habitual es una revisión anual y, con maquinaria que arranca a diario o ambiente húmedo, semestral." },
      { question: "¿Puede hacerse sin parar la actividad?", answer: "Casi siempre. Planificamos la visita fuera de horas punta y los cortes, si hacen falta, son breves y pactados." },
    ],
    origin: "proposed",
  },
];

/** Todas las landings, incluidos borradores (solo la puerta de calidad necesita verlos). */
export const draftAwareLandings = allLandings;

export const localLandings: LocalLandingEntry[] = allLandings.filter(
  (entry) => entry.status !== "draft"
);

export function getLocalLanding(
  serviceSlug: string | null | undefined,
  localitySlug: string | null | undefined
): LocalLandingEntry | undefined {
  return localLandings.find(
    (entry) => entry.serviceSlug === serviceSlug && entry.localitySlug === localitySlug
  );
}

export const landingsForService = (serviceSlug: string): LocalLandingEntry[] =>
  localLandings.filter((entry) => entry.serviceSlug === serviceSlug);

export const landingsForLocality = (localitySlug: string): LocalLandingEntry[] =>
  localLandings.filter((entry) => entry.localitySlug === localitySlug);
