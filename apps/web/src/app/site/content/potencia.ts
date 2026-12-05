/** Datos y cálculo de la calculadora de potencia contratada (sin dependencias: lo usa también scripts/check-calculadoras.ts). */

export type GrupoId = "cocina" | "lavado" | "clima" | "coche";

export interface Aparato {
  id: string;
  label: string;
  /** Potencia típica en uso simultáneo, en kW (en el coche, la del cargador por defecto). */
  kw: number;
  grupo: GrupoId;
  icon: string;
  /** Se puede tener más de una unidad funcionando a la vez. */
  multiple?: boolean;
}

/** Consumo que siempre está ahí: frigorífico, iluminación, router, televisión. */
export const CARGA_BASE_KW = 0.6;

export const grupos: { id: GrupoId; label: string }[] = [
  { id: "cocina", label: "Cocina" },
  { id: "lavado", label: "Lavado y plancha" },
  { id: "clima", label: "Clima y agua caliente" },
  { id: "coche", label: "Coche eléctrico" },
];

export const aparatos: Aparato[] = [
  { id: "placa", label: "Placa de inducción o vitro", kw: 2.5, grupo: "cocina", icon: "placa" },
  { id: "horno", label: "Horno", kw: 2, grupo: "cocina", icon: "horno" },
  { id: "microondas", label: "Microondas", kw: 1, grupo: "cocina", icon: "microondas" },
  { id: "lavavajillas", label: "Lavavajillas", kw: 1.8, grupo: "cocina", icon: "lavavajillas" },
  { id: "lavadora", label: "Lavadora calentando agua", kw: 2, grupo: "lavado", icon: "lavadora" },
  { id: "secadora", label: "Secadora", kw: 2.5, grupo: "lavado", icon: "secadora" },
  { id: "plancha", label: "Plancha o secador de pelo", kw: 1.5, grupo: "lavado", icon: "plancha" },
  { id: "termo", label: "Termo eléctrico", kw: 1.5, grupo: "clima", icon: "termo" },
  { id: "clima", label: "Aire acondicionado o bomba de calor", kw: 1.5, grupo: "clima", icon: "clima", multiple: true },
  { id: "calefactor", label: "Calefactor o radiador eléctrico", kw: 2, grupo: "clima", icon: "calefactor", multiple: true },
  { id: "coche", label: "Cargador de coche", kw: 7.4, grupo: "coche", icon: "coche" },
];

export const potenciasCargador = [2.3, 3.7, 7.4];

/** Potencias normalizadas en monofásico 230 V (kW). */
export const potenciasNormalizadas = [
  1.15, 1.725, 2.3, 3.45, 4.6, 5.75, 6.9, 8.05, 9.2, 10.35, 11.5, 14.49,
];

export const MAX_MONOFASICA = potenciasNormalizadas[potenciasNormalizadas.length - 1];

/** Intensidad del limitador para una potencia en monofásico 230 V, redondeada a 0,5 A. */
export function amperios(kw: number): number {
  return Math.round(((kw * 1000) / 230) * 2) / 2;
}

export type Veredicto = "bajar" | "ajustada" | "subir" | "trifasica";

export interface Segmento {
  id: string;
  label: string;
  kw: number;
}

export interface Periodo {
  cargaKw: number;
  recomendadaKw: number | null;
  veredicto: Veredicto;
  segmentos: Segmento[];
}

export interface EntradaPotencia {
  /** Unidades encendidas a la vez por aparato (0 = no). */
  cantidades: Record<string, number>;
  cocheKw: number;
  /** El coche se carga solo en horas valle. */
  cocheNoche: boolean;
  actualP1: number;
  actualP2: number;
  /** €/kW·día de cada periodo. */
  precioP1: number;
  precioP2: number;
}

export interface ResultadoPotencia {
  punta: Periodo;
  valle: Periodo;
  /** Las dos potencias recomendadas coinciden y basta un medidor. */
  iguales: boolean;
  costeActual: number;
  costeRecomendado: number | null;
  /** Positivo: ahorro al año con la recomendada. Negativo: coste extra. */
  diferenciaAnual: number | null;
}

const redondear = (kw: number) => Math.round(kw * 100) / 100;
const precioValido = (precio: number) => (Number.isFinite(precio) && precio > 0 ? precio : 0);

function periodo(segmentos: Segmento[], actualKw: number): Periodo {
  const cargaKw = redondear(segmentos.reduce((total, s) => total + s.kw, 0));
  const recomendadaKw = potenciasNormalizadas.find((kw) => kw >= cargaKw) ?? null;
  const veredicto: Veredicto =
    recomendadaKw === null
      ? "trifasica"
      : recomendadaKw > actualKw
        ? "subir"
        : recomendadaKw < actualKw
          ? "bajar"
          : "ajustada";
  return { cargaKw, recomendadaKw, veredicto, segmentos };
}

export function calcularPotencia(entrada: EntradaPotencia): ResultadoPotencia {
  const base: Segmento = { id: "base", label: "Siempre encendido", kw: CARGA_BASE_KW };
  const hogar: Segmento[] = [base];
  let coche: Segmento | null = null;

  for (const aparato of aparatos) {
    const unidades = Math.max(0, Math.floor(entrada.cantidades[aparato.id] ?? 0));
    if (!unidades) continue;
    if (aparato.id === "coche") {
      coche = { id: "coche", label: aparato.label, kw: entrada.cocheKw };
      continue;
    }
    const n = aparato.multiple ? unidades : 1;
    hogar.push({
      id: aparato.id,
      label: n > 1 ? `${aparato.label} ×${n}` : aparato.label,
      kw: redondear(aparato.kw * n),
    });
  }

  const conCoche = coche ? [...hogar, coche] : hogar;
  const cargaHogar = hogar.reduce((total, s) => total + s.kw, 0);

  // Cargando de noche, el coche no coincide con la punta; en valle manda lo mayor entre la casa (fines de semana) y base + coche.
  const segmentosPunta = coche && entrada.cocheNoche ? hogar : conCoche;
  const segmentosValle =
    coche && entrada.cocheNoche
      ? base.kw + coche.kw > cargaHogar
        ? [base, coche]
        : hogar
      : conCoche;

  const punta = periodo(segmentosPunta, entrada.actualP1);
  const valle = periodo(segmentosValle, entrada.actualP2);

  const p1 = precioValido(entrada.precioP1);
  const p2 = precioValido(entrada.precioP2);
  const costeActual = Math.round((entrada.actualP1 * p1 + entrada.actualP2 * p2) * 365);
  const costeRecomendado =
    punta.recomendadaKw !== null && valle.recomendadaKw !== null
      ? Math.round((punta.recomendadaKw * p1 + valle.recomendadaKw * p2) * 365)
      : null;

  return {
    punta,
    valle,
    iguales: punta.recomendadaKw === valle.recomendadaKw && punta.cargaKw === valle.cargaKw,
    costeActual,
    costeRecomendado,
    diferenciaAnual: costeRecomendado === null ? null : costeActual - costeRecomendado,
  };
}
