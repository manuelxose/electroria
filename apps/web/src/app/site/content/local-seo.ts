import { localities, type LocalityEntry } from "./site-content";
import { draftAwareLandings, type LocalLandingEntry } from "./local-landings";

/**
 * Mecanismo de SEO local dirigido por datos.
 *
 * Alta de un municipio  → añadir un LocalityEntry (zona) y, si hay contenido propio, sus landings.
 * Todo lo demás se propaga solo: rutas, sitemap, códigos de estado, pie, home, enlaces cercanos
 * y datos estructurados. Una página solo se publica si supera la puerta de calidad
 * (`npm run check:local-seo`), que se ejecuta también antes de cada build.
 */

/** Población aproximada (INE, redondeada). Solo prioriza el orden de trabajo; no se muestra en la web. */
export interface LocalityMeta {
  population: number;
  /** Municipios contiguos para el enlazado interno "zonas cercanas". */
  nearby: string[];
}

export const localityMeta: Record<string, LocalityMeta> = {
  vigo: { population: 293000, nearby: ["redondela", "mos", "nigran", "gondomar", "cangas", "moana"] },
  pontevedra: { population: 83000, nearby: ["redondela", "vigo"] },
  redondela: { population: 29500, nearby: ["vigo", "pontevedra", "mos"] },
  porrino: { population: 20000, nearby: ["mos", "vigo"] },
  nigran: { population: 18500, nearby: ["gondomar", "vigo"] },
  mos: { population: 15500, nearby: ["porrino", "vigo", "redondela"] },
  gondomar: { population: 14000, nearby: ["nigran", "vigo"] },
  "a-coruna": { population: 249000, nearby: ["ferrol", "santiago-de-compostela"] },
  ourense: { population: 105000, nearby: ["santiago-de-compostela"] },
  "santiago-de-compostela": { population: 98000, nearby: ["a-coruna", "ourense"] },
  ferrol: { population: 66000, nearby: ["a-coruna"] },
  cangas: { population: 26000, nearby: ["moana", "vigo"] },
  moana: { population: 19000, nearby: ["cangas", "vigo", "redondela"] },
};

/**
 * Cola de candidatos ordenada por población. NO se publican: necesitan confirmación de
 * cobertura real y contenido propio (casos, datos locales) antes de convertirse en LocalityEntry.
 * reach: "habitual" = dentro del área de trabajo diario; "programado" = solo proyectos planificados.
 */
export const localityCandidates: Array<{
  slug: string;
  name: string;
  population: number;
  reach: "habitual" | "programado";
}> = [
  { slug: "vilagarcia-de-arousa", name: "Vilagarcía de Arousa", population: 37500, reach: "programado" },
  { slug: "marin", name: "Marín", population: 25000, reach: "programado" },
  { slug: "ponteareas", name: "Ponteareas", population: 23000, reach: "habitual" },
  { slug: "a-estrada", name: "A Estrada", population: 20500, reach: "programado" },
  { slug: "sanxenxo", name: "Sanxenxo", population: 17500, reach: "programado" },
  { slug: "poio", name: "Poio", population: 17000, reach: "programado" },
  { slug: "tui", name: "Tui", population: 16500, reach: "habitual" },
  { slug: "baiona", name: "Baiona", population: 12500, reach: "habitual" },
];

export function nearbyLocalities(slug: string): LocalityEntry[] {
  return (localityMeta[slug]?.nearby ?? [])
    .map((neighbour) => localities.find((locality) => locality.slug === neighbour))
    .filter((locality): locality is LocalityEntry => Boolean(locality));
}

// ───────────────────────── Puerta de calidad ─────────────────────────

/** Umbrales de la guía de calidad de páginas de ubicación (palabras / % de contenido único). */
export const GATE = {
  /** Landings servicio × zona: cuelgan de la página de servicio y de la de zona, así que cuentan como secundarias. */
  landing: { minWords: 500, minUnique: 0.4 },
  /** Páginas de zona: hub con tarjetas de servicio; la longitud solo avisa, la unicidad bloquea. */
  zona: { minWords: 500, minUnique: 0.4 },
  maxSimilarity: 0.35,
  minTitle: 30,
  maxTitle: 60,
  warnPages: 30,
  stopPages: 50,
} as const;

export interface GateResult {
  path: string;
  kind: "landing" | "zona";
  words: number;
  unique: number;
  maxSimilarity: number;
  mostSimilarTo: string;
  /** Bloquean el build: señales de página puerta o incumplimiento duro. */
  issues: string[];
  /** Mejoras pendientes que no bloquean. */
  warnings: string[];
}

const SHINGLE = 5;

const normalise = (text: string): string[] =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const shingles = (words: string[]): Set<string> => {
  const out = new Set<string>();
  for (let i = 0; i + SHINGLE <= words.length; i += 1) {
    out.add(words.slice(i, i + SHINGLE).join(" "));
  }
  return out;
};

export function landingBody(entry: LocalLandingEntry): string {
  return [
    entry.h1,
    ...entry.intro,
    ...entry.scenarios.flatMap((item) => [item.title, item.text]),
    ...entry.scope,
    ...entry.compliance,
    ...(entry.budgetFactors ?? []),
    ...(entry.beforeVisit ?? []),
    ...entry.faqs.flatMap((item) => [item.question, item.answer]),
  ].join(" ");
}

export function zoneBody(entry: LocalityEntry): string {
  return [
    entry.title,
    entry.intro,
    ...(entry.context ?? []),
    ...entry.highlights,
    ...entry.faqs.flatMap((item) => [item.question, item.answer]),
  ].join(" ");
}

interface Doc {
  path: string;
  kind: "landing" | "zona";
  title: string;
  description: string;
  words: string[];
}

function evaluate(docs: Doc[]): GateResult[] {
  const sets = docs.map((doc) => shingles(doc.words));

  return docs.map((doc, index) => {
    const own = sets[index]!;
    const others = new Set<string>();
    let maxSimilarity = 0;
    let mostSimilarTo = "";

    docs.forEach((other, otherIndex) => {
      if (otherIndex === index || other.kind !== doc.kind) return;
      const theirs = sets[otherIndex]!;
      theirs.forEach((item) => others.add(item));
      let shared = 0;
      own.forEach((item) => {
        if (theirs.has(item)) shared += 1;
      });
      const union = own.size + theirs.size - shared;
      const similarity = union ? shared / union : 0;
      if (similarity > maxSimilarity) {
        maxSimilarity = similarity;
        mostSimilarTo = other.path;
      }
    });

    let sharedWithAny = 0;
    own.forEach((item) => {
      if (others.has(item)) sharedWithAny += 1;
    });
    const unique = own.size ? 1 - sharedWithAny / own.size : 1;

    const limits = GATE[doc.kind];
    const issues: string[] = [];
    const warnings: string[] = [];
    if (doc.words.length < limits.minWords) {
      const message = `${doc.words.length} palabras propias (mínimo ${limits.minWords})`;
      (doc.kind === "landing" ? issues : warnings).push(message);
    }
    if (unique < limits.minUnique) {
      issues.push(`${Math.round(unique * 100)}% único (mínimo ${limits.minUnique * 100}%)`);
    }
    if (maxSimilarity > GATE.maxSimilarity) {
      issues.push(`demasiado parecida a ${mostSimilarTo} (${Math.round(maxSimilarity * 100)}%)`);
    }
    if (doc.title.length < GATE.minTitle || doc.title.length > GATE.maxTitle) {
      issues.push(`título de ${doc.title.length} caracteres (${GATE.minTitle}-${GATE.maxTitle})`);
    }
    if (!doc.description) issues.push("sin meta description");

    return {
      path: doc.path,
      kind: doc.kind,
      words: doc.words.length,
      unique,
      maxSimilarity,
      mostSimilarTo,
      issues,
      warnings,
    };
  });
}

/** Evalúa todas las páginas locales publicadas y devuelve los resultados y los avisos globales. */
export function runLocalSeoGate(): { results: GateResult[]; global: string[] } {
  const brand = " | Electroria";
  const docs: Doc[] = [
    ...draftAwareLandings.map<Doc>((entry) => ({
        path: entry.seo.path,
        kind: "landing",
        title: entry.seo.title + brand,
        description: entry.seo.description,
        words: normalise(landingBody(entry)),
      })),
    ...localities.map<Doc>((entry) => ({
      path: entry.seo.path,
      kind: "zona",
      title: entry.seo.title.includes("Electroria") ? entry.seo.title : entry.seo.title + brand,
      description: entry.seo.description,
      words: normalise(zoneBody(entry)),
    })),
  ];

  const global: string[] = [];
  if (docs.length >= GATE.stopPages) {
    global.push(`PARADA: ${docs.length} páginas locales (límite ${GATE.stopPages}); exige justificación y presencia real por municipio`);
  } else if (docs.length >= GATE.warnPages) {
    global.push(`AVISO: ${docs.length} páginas locales (a partir de ${GATE.warnPages} exige 60% de contenido único)`);
  }

  const titles = new Map<string, string>();
  docs.forEach((doc) => {
    const clash = titles.get(doc.title);
    if (clash) global.push(`título duplicado entre ${clash} y ${doc.path}`);
    titles.set(doc.title, doc.path);
  });

  return { results: evaluate(docs), global };
}
