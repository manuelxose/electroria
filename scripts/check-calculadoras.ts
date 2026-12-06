// Autocomprobación de las calculadoras: node scripts/check-calculadoras.ts (Node 23.6+).
import assert from "node:assert/strict";
import { amperios, calcularPotencia, type EntradaPotencia } from "../apps/web/src/app/site/content/potencia.ts";
import {
  calcularCargaCoche,
  calcularConsumo,
  calcularLed,
  evaluarBoletin,
  evaluarSenales,
} from "../apps/web/src/app/site/content/calculadoras.ts";

const casa = (cantidades: Record<string, number>, extra: Partial<EntradaPotencia> = {}): EntradaPotencia => ({
  cantidades,
  cocheKw: 7.4,
  cocheNoche: true,
  actualP1: 6.9,
  actualP2: 6.9,
  precioP1: 0.1,
  precioP2: 0.04,
  ...extra,
});

// Potencia: 0,6 + placa 2,5 + horno 2 = 5,1 kW -> 5,75 kW en ambos periodos; con 6,9 kW se ahorra.
const bajar = calcularPotencia(casa({ placa: 1, horno: 1 }));
assert.equal(bajar.punta.cargaKw, 5.1);
assert.equal(bajar.punta.recomendadaKw, 5.75);
assert.equal(bajar.punta.veredicto, "bajar");
assert.ok(bajar.iguales);
assert.equal(bajar.costeActual, Math.round(6.9 * 0.14 * 365));
assert.equal(bajar.diferenciaAnual, bajar.costeActual - Math.round(5.75 * 0.14 * 365));

// Justo en el escalón y unidades múltiples: 0,6 + 2 radiadores (4) = 4,6.
const ajustada = calcularPotencia(casa({ calefactor: 2 }, { actualP1: 4.6, actualP2: 4.6 }));
assert.equal(ajustada.punta.cargaKw, 4.6);
assert.equal(ajustada.punta.veredicto, "ajustada");

// Coche de noche: no suma en punta; en valle manda base + coche (8 kW) -> 8,05.
const coche = calcularPotencia(casa({ placa: 1, coche: 1 }, { actualP1: 4.6, actualP2: 4.6 }));
assert.equal(coche.punta.cargaKw, 3.1);
assert.equal(coche.valle.cargaKw, 8);
assert.equal(coche.valle.recomendadaKw, 8.05);
assert.equal(coche.valle.veredicto, "subir");
assert.ok(!coche.iguales);

// Coche a cualquier hora suma en los dos periodos.
const cocheDia = calcularPotencia(casa({ placa: 1, coche: 1 }, { cocheNoche: false, cocheKw: 3.7 }));
assert.equal(cocheDia.punta.cargaKw, 6.8);
assert.equal(cocheDia.valle.cargaKw, 6.8);

// Más de 14,49 kW no cabe en monofásico.
const todo = calcularPotencia(casa({ placa: 1, horno: 1, lavadora: 1, secadora: 1, termo: 1, calefactor: 3 }));
assert.equal(todo.punta.veredicto, "trifasica");
assert.equal(todo.diferenciaAnual, null);

// Precio inválido no rompe el cálculo.
assert.equal(calcularPotencia(casa({}, { precioP1: Number.NaN, precioP2: -1 })).costeActual, 0);

assert.equal(amperios(4.6), 20);
assert.equal(amperios(1.725), 7.5);
assert.equal(amperios(14.49), 63);

// Carga del coche: 1000 km, 16 kWh/100 km, +10 % pérdidas = 176 kWh; todo en valle a 0,10 € = 17,6 €.
const carga = calcularCargaCoche({ kmMes: 1000, kwh100: 16, fraccionValle: 1, precioValle: 0.1, precioPunta: 0.2, litros100: 6, precioLitro: 1.5 });
assert.ok(Math.abs(carga.kwhMes - 176) < 1e-9);
assert.ok(Math.abs(carga.costeMes - 17.6) < 1e-9);
assert.ok(Math.abs(carga.combustibleMes - 90) < 1e-9);
assert.ok(Math.abs(carga.ahorroAnual - (90 - 17.6) * 12) < 1e-9);
assert.ok(Math.abs(carga.horasDia[2].horas - 176 / 30 / 7.4) < 1e-9);
assert.equal(calcularCargaCoche({ kmMes: 0, kwh100: 16, fraccionValle: 1, precioValle: 0.1, precioPunta: 0.2, litros100: 6, precioLitro: 1.5 }).coste100km, 0);

// Consumo: lavadora 0,9 kWh × 4/semana; frigorífico 300 kWh/año; ordenados de más a menos.
const consumo = calcularConsumo({ lavadora: 4, frigorifico: 1, termo: 0 }, 0.15);
assert.equal(consumo.filas.length, 2);
assert.equal(consumo.filas[0].aparato.id, "frigorifico");
assert.ok(Math.abs(consumo.filas[0].kwhMes - 25) < 1e-9);
assert.ok(Math.abs(consumo.filas[1].kwhMes - 0.9 * 4 * 52 / 12) < 1e-9);
assert.ok(Math.abs(consumo.filas.reduce((t, f) => t + f.parte, 0) - 1) < 1e-9);
assert.ok(Math.abs(consumo.totalAnio - consumo.totalMes * 12) < 1e-9);

// Boletín.
assert.equal(evaluarBoletin({ motivo: "alta", inmueble: "vivienda" }), null);
assert.equal(evaluarBoletin({ motivo: "alta", inmueble: "vivienda", antigua: "no", tieneBoletin: "no" })?.nivel, "si");
assert.equal(evaluarBoletin({ motivo: "potencia", inmueble: "vivienda", antigua: "no", tieneBoletin: "si" }), null);
assert.equal(evaluarBoletin({ motivo: "potencia", inmueble: "vivienda", antigua: "no", tieneBoletin: "si", superaMaxima: "no" })?.nivel, "no");
assert.equal(evaluarBoletin({ motivo: "potencia", inmueble: "vivienda", antigua: "si", tieneBoletin: "si", superaMaxima: "no" })?.nivel, "probable");
assert.equal(evaluarBoletin({ motivo: "potencia", inmueble: "local", antigua: "no", tieneBoletin: "si", superaMaxima: "si" })?.tarifa, "potencia");
assert.equal(evaluarBoletin({ motivo: "actividad", inmueble: "nave", antigua: "no", tieneBoletin: "si" })?.tarifa, null);
assert.equal(evaluarBoletin({ motivo: "titular", inmueble: "vivienda", antigua: "no", tieneBoletin: "si" })?.nivel, "no");

// LED: 5 plantas × 2 puntos a 40 W, 4 h/día = 584 kWh/año; LED 10 W con detector (×0,5) = 73 kWh/año.
const led = calcularLed({ plantas: 5, puntosPorPlanta: 2, wEscalera: 40, horasEscalera: 4, puntosGaraje: 0, wGaraje: 72, horasGaraje: 12, detectores: true, precioKwh: 0.2, coste: 0 });
assert.ok(Math.abs(led.escalera.antesKwh - 584) < 1e-9);
assert.ok(Math.abs(led.escalera.despuesKwh - 73) < 1e-9);
assert.ok(Math.abs(led.ahorroEur - 511 * 0.2) < 1e-9);
assert.equal(led.amortizacionAnios, null);
assert.ok(Math.abs((calcularLed({ plantas: 5, puntosPorPlanta: 2, wEscalera: 40, horasEscalera: 4, puntosGaraje: 0, wGaraje: 72, horasGaraje: 12, detectores: true, precioKwh: 0.2, coste: 1022 }).amortizacionAnios ?? 0) - 10) < 1e-9);

// Señales de instalación antigua.
assert.deepEqual(evaluarSenales([]), { nivel: "sin-senales", graves: 0, total: 0 });
assert.deepEqual(evaluarSenales(["edad", "saltos"]), { nivel: "recomendable", graves: 0, total: 2 });
assert.equal(evaluarSenales(["edad", "tierra", "desconocida"]).nivel, "urgente");
assert.equal(evaluarSenales(["edad", "tierra", "desconocida"]).total, 2);

console.log("check-calculadoras: OK");
