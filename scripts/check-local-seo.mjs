// Puerta de calidad del SEO local: falla si una landing o zona es fina, duplicada o supera el cupo.
// Uso: npm run check:local-seo   (--json para salida máquina, --backlog para ver candidatos)
import { build } from "esbuild";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const entry = resolve(root, "apps/web/src/app/site/content/local-seo.ts");

try {
  // Se empaqueta en memoria (sin escribir ficheros) y se importa como módulo de datos.
  const bundle = await build({
    entryPoints: [entry],
    write: false,
    outfile: "gate.mjs",
    bundle: true,
    platform: "node",
    format: "esm",
    logLevel: "silent",
  });
  const code = Buffer.from(bundle.outputFiles[0].text).toString("base64");
  const gate = await import(`data:text/javascript;base64,${code}`);
  const { results, global } = gate.runLocalSeoGate();
  const failing = results.filter((item) => item.issues.length);

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ results, global }, null, 2));
  } else {
    const pad = (value, size) => String(value).padEnd(size);
    console.log(`${pad("Página", 52)} ${pad("Tipo", 8)} ${pad("Pal.", 6)} ${pad("Único", 6)} ${pad("Parecido", 9)} Estado`);
    for (const item of results) {
      console.log(
        `${pad(item.path, 52)} ${pad(item.kind, 8)} ${pad(item.words, 6)} ${pad(`${Math.round(item.unique * 100)}%`, 6)} ${pad(`${Math.round(item.maxSimilarity * 100)}%`, 9)} ${item.issues.length ? "FALLA" : item.warnings.length ? "aviso" : "ok"}`
      );
      item.issues.forEach((issue) => console.log(`    x ${issue}`));
      item.warnings.forEach((warning) => console.log(`    ! ${warning}`));
    }
    global.forEach((line) => console.log(line));
    if (process.argv.includes("--backlog")) {
      const published = new Set(Object.keys(gate.localityMeta));
      console.log("\nCandidatos (no publicados), por población aproximada:");
      gate.localityCandidates
        .filter((item) => !published.has(item.slug))
        .sort((a, b) => b.population - a.population)
        .forEach((item) => console.log(`  ${pad(item.name, 26)} ~${item.population}  ${item.reach}`));
    }
  }

  const blocked = failing.length > 0 || global.some((line) => line.startsWith("PARADA") || line.includes("duplicado"));
  const warned = results.filter((item) => !item.issues.length && item.warnings.length).length;
  console.log(`\n${results.length} páginas evaluadas: ${failing.length} con errores, ${warned} con avisos.`);
  process.exitCode = blocked ? 1 : 0;
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
