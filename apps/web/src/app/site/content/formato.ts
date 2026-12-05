/** Formato numérico único para las calculadoras: es-ES, agrupando siempre los miles. */
const fmt = (maxDecimals: number, minDecimals = 0) =>
  new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: minDecimals,
    // "always" agrupa también 4 cifras (1.290), para que todas las cifras compartan formato.
    useGrouping: "always" as unknown as boolean,
  });

const kwFmt = fmt(3);
const eurFmt = fmt(0);
const eurCentFmt = fmt(2, 2);
const numFmt = fmt(1);

export const formatKw = (kw: number) => `${kwFmt.format(kw)} kW`;
export const formatEur = (eur: number) => `${eurFmt.format(eur)} €`;
export const formatEurCent = (eur: number) => `${eurCentFmt.format(eur)} €`;
export const formatNum = (n: number) => numFmt.format(n);
