// Autocomprobación de la calculadora de potencia: node scripts/check-potencia.ts (Node 23.6+).
import assert from "node:assert/strict";
import { calcularPotencia } from "../apps/web/src/app/site/content/potencia.ts";

// Base 0,6 + placa 2,5 + horno 2 = 5,1 kW -> 5,75 kW. Con 6,9 kW contratados conviene bajar.
const bajar = calcularPotencia(["placa", "horno"], 6.9, 0.1);
assert.equal(bajar.cargaKw, 5.1);
assert.equal(bajar.recomendadaKw, 5.75);
assert.equal(bajar.veredicto, "bajar");
assert.equal(bajar.ahorroAnual, 42); // 1,15 kW * 0,10 €/kW·día * 365

// Justo en el escalón: 0,6 + placa 2,5 + plancha 1,5 = 4,6 kW.
assert.equal(calcularPotencia(["placa", "plancha"], 4.6, 0.1).veredicto, "ajustada");

// Se queda corta.
assert.equal(calcularPotencia(["placa", "horno", "lavadora"], 4.6, 0.1).veredicto, "subir");

// Más de 14,49 kW no cabe en monofásico.
const todo = calcularPotencia(
  ["placa", "horno", "microondas", "lavadora", "lavavajillas", "secadora", "termo", "clima", "calefactor"],
  9.2,
  0.1
);
assert.equal(todo.veredicto, "trifasica");
assert.equal(todo.recomendadaKw, null);

// Precio inválido no rompe el cálculo.
assert.equal(calcularPotencia([], 3.45, Number.NaN).ahorroAnual, 0);

console.log("check-potencia: OK");
