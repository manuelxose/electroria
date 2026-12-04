import type { EditorialArticle } from "./types";
import { article as boletin } from "./boletin-electrico-cie";
import { article as vivienda } from "./revision-vivienda-antigua";
import { article as recarga } from "./recarga-vehiculo-electrico";
import { article as diferencial } from "./salta-diferencial";
import { article as mantenimiento } from "./mantenimiento-comunidades-locales";
import { article as potencia } from "./potencia-contratada-ahorro";

export type { EditorialArticle };

/** Artículos propios, de más reciente a más antiguo. */
export const editorialArticles: EditorialArticle[] = [
  potencia,
  mantenimiento,
  diferencial,
  recarga,
  vivienda,
  boletin,
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
