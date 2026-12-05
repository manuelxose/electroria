/** Datos y cálculo de la calculadora de potencia contratada (sin dependencias: lo usa también scripts/check-potencia.ts). */

export interface Aparato {
  id: string;
  label: string;
  /** Potencia típica en uso simultáneo, en kW. */
  kw: number;
}

/** Consumo que siempre está ahí: frigorífico, iluminación, router, televisión. */
export const CARGA_BASE_KW = 0.6;

export const aparatos: Aparato[] = [
  { id: "placa", label: "Placa de inducción o vitrocerámica", kw: 2.5 },
  { id: "horno", label: "Horno", kw: 2 },
  { id: "microondas", label: "Microondas", kw: 1 },
  { id: "lavadora", label: "Lavadora (calentando agua)", kw: 2 },
  { id: "lavavajillas", label: "Lavavajillas", kw: 1.8 },
  { id: "secadora", label: "Secadora", kw: 2.5 },
  { id: "termo", label: "Termo eléctrico", kw: 1.5 },
  { id: "clima", label: "Aire acondicionado o bomba de calor", kw: 1.5 },
  { id: "calefactor", label: "Calefactor o radiador eléctrico", kw: 2 },
  { id: "plancha", label: "Plancha o secador de pelo", kw: 1.5 },
  { id: "coche", label: "Cargador de coche eléctrico (3,7 kW)", kw: 3.7 },
];

/** Potencias normalizadas en monofásico 230 V (kW). */
export const potenciasNormalizadas = [
  1.15, 1.725, 2.3, 3.45, 4.6, 5.75, 6.9, 8.05, 9.2, 10.35, 11.5, 14.49,
];

export type Veredicto = "bajar" | "ajustada" | "subir" | "trifasica";

export interface ResultadoPotencia {
  cargaKw: number;
  recomendadaKw: number | null;
  veredicto: Veredicto;
  /** Ahorro anual estimado en euros (solo si conviene bajar). */
  ahorroAnual: number;
}

export function calcularPotencia(
  idsSeleccionados: string[],
  potenciaActualKw: number,
  precioKwDia: number
): ResultadoPotencia {
  const cargaKw =
    Math.round(
      (CARGA_BASE_KW +
        aparatos
          .filter((aparato) => idsSeleccionados.includes(aparato.id))
          .reduce((total, aparato) => total + aparato.kw, 0)) *
        100
    ) / 100;

  const recomendadaKw = potenciasNormalizadas.find((kw) => kw >= cargaKw) ?? null;
  if (recomendadaKw === null) {
    return { cargaKw, recomendadaKw, veredicto: "trifasica", ahorroAnual: 0 };
  }

  if (recomendadaKw > potenciaActualKw) {
    return { cargaKw, recomendadaKw, veredicto: "subir", ahorroAnual: 0 };
  }

  if (recomendadaKw < potenciaActualKw) {
    const precio = Number.isFinite(precioKwDia) && precioKwDia > 0 ? precioKwDia : 0;
    const ahorroAnual = Math.round((potenciaActualKw - recomendadaKw) * precio * 365);
    return { cargaKw, recomendadaKw, veredicto: "bajar", ahorroAnual };
  }

  return { cargaKw, recomendadaKw, veredicto: "ajustada", ahorroAnual: 0 };
}
