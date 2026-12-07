/** Datos y cálculos de las calculadoras (sin dependencias: lo usa también scripts/check-calculadoras.ts). */

const finito = (n: number, porDefecto = 0) => (Number.isFinite(n) && n >= 0 ? n : porDefecto);

/* ---------- Coste de cargar el coche eléctrico ---------- */

/** Energía que se pierde entre el enchufe y la batería. */
export const PERDIDAS_CARGA = 0.1;

export const tiposCoche = [
  { id: "urbano", label: "Urbano", kwh100: 14 },
  { id: "compacto", label: "Compacto", kwh100: 16 },
  { id: "suv", label: "SUV o grande", kwh100: 19 },
];

export interface EntradaCarga {
  kmMes: number;
  kwh100: number;
  /** Parte de la carga hecha en horas valle, de 0 a 1. */
  fraccionValle: number;
  precioValle: number;
  precioPunta: number;
  litros100: number;
  precioLitro: number;
}

export interface ResultadoCarga {
  kwhMes: number;
  costeMes: number;
  coste100km: number;
  combustibleMes: number;
  ahorroAnual: number;
  /** Horas de carga al día con cada potencia de cargador. */
  horasDia: { kw: number; horas: number }[];
}

export function calcularCargaCoche(e: EntradaCarga): ResultadoCarga {
  const km = finito(e.kmMes);
  const valle = Math.min(1, finito(e.fraccionValle));
  const kwhMes = (km / 100) * finito(e.kwh100) * (1 + PERDIDAS_CARGA);
  const precioMedio = finito(e.precioValle) * valle + finito(e.precioPunta) * (1 - valle);
  const costeMes = kwhMes * precioMedio;
  const combustibleMes = (km / 100) * finito(e.litros100) * finito(e.precioLitro);
  return {
    kwhMes,
    costeMes,
    coste100km: km ? (costeMes / km) * 100 : 0,
    combustibleMes,
    ahorroAnual: (combustibleMes - costeMes) * 12,
    horasDia: [2.3, 3.7, 7.4].map((kw) => ({ kw, horas: kwhMes / 30 / kw })),
  };
}

/* ---------- Consumo de electrodomésticos ---------- */

export type ModoConsumo = "horas" | "usos" | "anual";

export interface AparatoConsumo {
  id: string;
  label: string;
  icon: string;
  modo: ModoConsumo;
  /** Potencia media en W (modo horas). */
  w?: number;
  /** kWh por uso (modo usos). */
  kwhUso?: number;
  /** kWh al año (modo anual). */
  kwhAnio?: number;
  /** Horas al día, usos a la semana o 1/0 (incluido) según el modo. */
  porDefecto: number;
  consejo: string;
}

export const aparatosConsumo: AparatoConsumo[] = [
  { id: "frigorifico", label: "Frigorífico", icon: "frigorifico", modo: "anual", kwhAnio: 300, porDefecto: 1, consejo: "Si tiene más de 10 años, uno nuevo suele gastar bastante menos. Aléjalo del horno y deja espacio detrás." },
  { id: "termo", label: "Termo eléctrico", icon: "termo", modo: "horas", w: 1500, porDefecto: 2, consejo: "Prográmalo para calentar en horas valle y baja el termostato a 50–55 °C." },
  { id: "clima", label: "Aire acondicionado o bomba de calor", icon: "clima", modo: "horas", w: 900, porDefecto: 3, consejo: "Cada grado de más en invierno o de menos en verano se nota. Limpia los filtros cada temporada." },
  { id: "calefactor", label: "Calefactor o radiador eléctrico", icon: "calefactor", modo: "horas", w: 2000, porDefecto: 0, consejo: "Es la forma más cara de calentar con electricidad: una bomba de calor da el mismo calor con mucha menos energía." },
  { id: "placa", label: "Placa de inducción", icon: "placa", modo: "horas", w: 1200, porDefecto: 1, consejo: "Usa tapa y recipientes del tamaño de la zona. La inducción ya es de lo más eficiente." },
  { id: "horno", label: "Horno", icon: "horno", modo: "usos", kwhUso: 1.2, porDefecto: 2, consejo: "Evita abrirlo mientras cocina y aprovecha el calor residual en los últimos minutos." },
  { id: "microondas", label: "Microondas", icon: "microondas", modo: "horas", w: 1000, porDefecto: 0.25, consejo: "Para calentar raciones pequeñas gasta menos que el horno." },
  { id: "lavadora", label: "Lavadora", icon: "lavadora", modo: "usos", kwhUso: 0.9, porDefecto: 4, consejo: "Lava en frío o a 30 °C y con carga completa: casi toda la energía se va en calentar agua." },
  { id: "lavavajillas", label: "Lavavajillas", icon: "lavavajillas", modo: "usos", kwhUso: 1, porDefecto: 5, consejo: "Usa el programa eco y ponlo lleno, mejor en horas valle." },
  { id: "secadora", label: "Secadora", icon: "secadora", modo: "usos", kwhUso: 2.5, porDefecto: 1, consejo: "Centrifuga bien antes y, si puedes, tiende. Las secadoras con bomba de calor gastan mucho menos." },
  { id: "tv", label: "Televisión", icon: "tv", modo: "horas", w: 100, porDefecto: 4, consejo: "Baja el brillo y apágala del todo en vez de dejarla en espera." },
  { id: "ordenador", label: "Ordenador", icon: "ordenador", modo: "horas", w: 120, porDefecto: 3, consejo: "Activa la suspensión automática y apaga la regleta al terminar." },
  { id: "luces", label: "Iluminación LED de la casa", icon: "luz", modo: "horas", w: 60, porDefecto: 5, consejo: "Si aún quedan halógenas o incandescentes, cambiarlas a LED es lo más rentable." },
  { id: "standby", label: "Router y aparatos en espera", icon: "router", modo: "anual", kwhAnio: 90, porDefecto: 1, consejo: "Una regleta con interruptor corta el consumo en espera de la tele y los cargadores." },
];

const DIAS_MES = 365 / 12;
const SEMANAS_MES = 52 / 12;

export function kwhMesAparato(aparato: AparatoConsumo, valor: number): number {
  const v = finito(valor);
  if (aparato.modo === "horas") return ((aparato.w ?? 0) / 1000) * Math.min(24, v) * DIAS_MES;
  if (aparato.modo === "usos") return (aparato.kwhUso ?? 0) * v * SEMANAS_MES;
  return v > 0 ? (aparato.kwhAnio ?? 0) / 12 : 0;
}

export interface FilaConsumo {
  aparato: AparatoConsumo;
  kwhMes: number;
  euroMes: number;
  /** Parte del total, de 0 a 1. */
  parte: number;
}

export interface ResultadoConsumo {
  filas: FilaConsumo[];
  totalKwhMes: number;
  totalMes: number;
  totalAnio: number;
}

export function calcularConsumo(valores: Record<string, number>, precioKwh: number): ResultadoConsumo {
  const precio = finito(precioKwh);
  const base = aparatosConsumo
    .map((aparato) => {
      const kwhMes = kwhMesAparato(aparato, valores[aparato.id] ?? 0);
      return { aparato, kwhMes, euroMes: kwhMes * precio };
    })
    .filter((fila) => fila.kwhMes > 0)
    .sort((a, b) => b.kwhMes - a.kwhMes);
  const totalKwhMes = base.reduce((total, fila) => total + fila.kwhMes, 0);
  const totalMes = totalKwhMes * precio;
  return {
    filas: base.map((fila) => ({ ...fila, parte: totalKwhMes ? fila.kwhMes / totalKwhMes : 0 })),
    totalKwhMes,
    totalMes,
    totalAnio: totalMes * 12,
  };
}

/* ---------- ¿Necesito boletín? ---------- */

export type Motivo = "alta" | "baja" | "potencia" | "titular" | "reforma" | "actividad";
export type Inmueble = "vivienda" | "local" | "garaje" | "nave";
export type SiNo = "si" | "no" | "nose";

export interface RespuestasBoletin {
  motivo?: Motivo;
  inmueble?: Inmueble;
  /** La instalación tiene más de 20 años. */
  antigua?: SiNo;
  tieneBoletin?: SiNo;
  /** La nueva potencia supera la máxima admisible del boletín actual (solo si motivo = potencia). */
  superaMaxima?: SiNo;
}

export type NivelBoletin = "si" | "probable" | "depende" | "no";
export type TarifaBoletin = "vivienda" | "potencia" | "local";

export interface VeredictoBoletin {
  nivel: NivelBoletin;
  titulo: string;
  explicacion: string;
  /** Tarifa de la página del boletín que encaja; null si es a medida. */
  tarifa: TarifaBoletin | null;
}

/** Faltan respuestas para dar un veredicto. */
export function boletinCompleto(r: RespuestasBoletin): boolean {
  if (!r.motivo || !r.inmueble || !r.antigua || !r.tieneBoletin) return false;
  return r.motivo !== "potencia" || Boolean(r.superaMaxima);
}

export function evaluarBoletin(r: RespuestasBoletin): VeredictoBoletin | null {
  if (!boletinCompleto(r)) return null;

  const tarifaBase: TarifaBoletin | null =
    r.inmueble === "nave" ? null : r.inmueble === "vivienda" ? "vivienda" : "local";
  // Con instalación antigua o sin boletín, la distribuidora puede pedir uno nuevo.
  const dudosa = r.antigua === "si" || r.tieneBoletin !== "si";
  const veredicto = (nivel: NivelBoletin, titulo: string, explicacion: string, tarifa: TarifaBoletin | null = tarifaBase): VeredictoBoletin => ({
    nivel,
    titulo,
    explicacion:
      r.inmueble === "nave" ? `${explicacion} En una nave puede hacer falta proyecto: lo valoramos aparte.` : explicacion,
    tarifa,
  });

  switch (r.motivo) {
    case "alta":
      return veredicto("si", "Necesitas boletín", "Para dar de alta un suministro nuevo, la distribuidora siempre pide el certificado de la instalación.");
    case "actividad":
      return veredicto("si", "Necesitas boletín", "Abrir un local o cambiar de actividad exige certificar la instalación para ese uso.", r.inmueble === "nave" ? null : "local");
    case "reforma":
      return veredicto("probable", "Probablemente sí", "Si la reforma cambia la instalación de forma importante, hay que emitir un certificado nuevo que la recoja.");
    case "potencia":
      if (r.superaMaxima === "si")
        return veredicto("si", "Necesitas boletín", "La nueva potencia supera la máxima admisible de tu certificado, así que hace falta uno nuevo que la cubra.", r.inmueble === "nave" ? null : "potencia");
      if (r.superaMaxima === "nose")
        return veredicto("depende", "Depende de tu boletín actual", "Mira la potencia máxima admisible que figura en tu boletín. Si no lo tienes a mano, lo revisamos contigo.", r.inmueble === "nave" ? null : "potencia");
      return dudosa
        ? veredicto("probable", "Probablemente sí", "Aunque no superes la máxima admisible, con una instalación antigua o sin boletín la distribuidora puede pedir uno nuevo.", r.inmueble === "nave" ? null : "potencia")
        : veredicto("no", "Probablemente no", "Si no superas la potencia máxima admisible de tu boletín, normalmente basta con pedir el cambio a tu comercializadora.");
    case "baja":
      return dudosa
        ? veredicto("probable", "Probablemente sí", "Para reactivar un suministro con instalación antigua o sin boletín, la distribuidora suele pedir un certificado nuevo.")
        : veredicto("depende", "Depende del tiempo de baja", "Si el suministro lleva mucho tiempo de baja, la distribuidora puede pedir un boletín actualizado. Te lo confirmamos con tus datos.");
    case "titular":
      return dudosa
        ? veredicto("probable", "Puede que sí", "Un cambio de titular normalmente no lo exige, pero con instalación antigua o sin boletín la distribuidora puede pedirlo.")
        : veredicto("no", "Probablemente no", "Para un cambio de titular con boletín vigente, normalmente basta con el trámite con tu comercializadora.");
  }
  return null;
}

/* ---------- Ahorro LED en comunidades ---------- */

/** Potencia típica de las luminarias LED que sustituyen a las actuales, en W. */
export const W_LED_ESCALERA = 10;
export const W_LED_GARAJE = 30;
/** Parte de las horas encendidas que quedan con detectores de presencia. */
export const FACTOR_DETECTOR_ESCALERA = 0.5;
export const FACTOR_DETECTOR_GARAJE = 0.3;

export interface EntradaLed {
  plantas: number;
  puntosPorPlanta: number;
  wEscalera: number;
  horasEscalera: number;
  puntosGaraje: number;
  wGaraje: number;
  horasGaraje: number;
  detectores: boolean;
  precioKwh: number;
  /** Presupuesto de la reforma, opcional (0 = sin dato). */
  coste: number;
}

export interface ZonaLed {
  antesKwh: number;
  despuesKwh: number;
  antesEur: number;
  despuesEur: number;
}

export interface ResultadoLed {
  escalera: ZonaLed;
  garaje: ZonaLed;
  ahorroKwh: number;
  ahorroEur: number;
  /** Parte del gasto actual que se ahorra, de 0 a 1. */
  ahorroParte: number;
  /** Años para amortizar la reforma; null sin presupuesto o sin ahorro. */
  amortizacionAnios: number | null;
}

const kwhAnio = (puntos: number, w: number, horas: number) => (puntos * w * Math.min(24, horas) * 365) / 1000;

export function calcularLed(e: EntradaLed): ResultadoLed {
  const precio = finito(e.precioKwh);
  const puntosEscalera = finito(e.plantas) * finito(e.puntosPorPlanta);
  const puntosGaraje = finito(e.puntosGaraje);
  const zona = (puntos: number, wAntes: number, horas: number, wLed: number, factor: number): ZonaLed => {
    const antesKwh = kwhAnio(puntos, finito(wAntes), finito(horas));
    const despuesKwh = kwhAnio(puntos, wLed, finito(horas) * (e.detectores ? factor : 1));
    return { antesKwh, despuesKwh, antesEur: antesKwh * precio, despuesEur: despuesKwh * precio };
  };
  const escalera = zona(puntosEscalera, e.wEscalera, e.horasEscalera, W_LED_ESCALERA, FACTOR_DETECTOR_ESCALERA);
  const garaje = zona(puntosGaraje, e.wGaraje, e.horasGaraje, W_LED_GARAJE, FACTOR_DETECTOR_GARAJE);
  const antesEur = escalera.antesEur + garaje.antesEur;
  const ahorroKwh = escalera.antesKwh + garaje.antesKwh - escalera.despuesKwh - garaje.despuesKwh;
  const ahorroEur = ahorroKwh * precio;
  const coste = finito(e.coste);
  return {
    escalera,
    garaje,
    ahorroKwh,
    ahorroEur,
    ahorroParte: antesEur ? ahorroEur / antesEur : 0,
    amortizacionAnios: coste > 0 && ahorroEur > 0 ? coste / ahorroEur : null,
  };
}

// ── Señales de instalación antigua ──────────────────────────────────

export interface SenalInstalacion {
  id: string;
  label: string;
  /** Riesgo de incendio o descarga: no esperar. */
  grave: boolean;
}

export const senalesInstalacion: SenalInstalacion[] = [
  { id: "fusibles", label: "Cuadro con fusibles de rosca o sin diferencial", grave: true },
  { id: "tierra", label: "Enchufes sin toma de tierra, de dos agujeros sin patillas laterales", grave: true },
  { id: "cables", label: "Cables forrados de tela o de goma que se cuartea", grave: true },
  { id: "calor", label: "Enchufes o interruptores que se calientan, chispean o huelen a quemado", grave: true },
  { id: "saltos", label: "El diferencial o los automáticos saltan a menudo", grave: false },
  { id: "edad", label: "La instalación tiene más de 25 años y nunca se ha revisado", grave: false },
  { id: "regletas", label: "Vives con regletas y ladrones porque faltan enchufes", grave: false },
  { id: "tramite", label: "Vas a comprar, vender, alquilar o reformar", grave: false },
];

export type NivelRevision = "urgente" | "recomendable" | "sin-senales";

export function evaluarSenales(marcadas: string[]): { nivel: NivelRevision; graves: number; total: number } {
  const elegidas = senalesInstalacion.filter((s) => marcadas.includes(s.id));
  const graves = elegidas.filter((s) => s.grave).length;
  const nivel: NivelRevision = graves ? "urgente" : elegidas.length ? "recomendable" : "sin-senales";
  return { nivel, graves, total: elegidas.length };
}
