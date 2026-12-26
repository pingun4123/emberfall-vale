/**
 * Emberfall Vale — Lanterns of the Hollow
 * Entry point (Node.js 22+, standard library only).
 *
 * The game is a single self-contained file: game/index.html
 * (HTML5 Canvas, zero network requests, zero external assets).
 * This program hands it in: it copies game/ and screenshots/ to
 * /output (MAKEFUN_OUTPUT_DIR outside the grader) and writes
 * /output/dossier.json with buildDossier from the vendored
 * make.fun library (vendor/makefun-game.ts, kit original).
 *
 * Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 */
import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gamePath: string = join(root, "game", "index.html");

// Sanity checks on the game file before handing it in.
const html: string = existsSync(gamePath) ? readFileSync(gamePath, "utf8") : "";
const checks: Array<[string, boolean]> = [
  ["game/index.html exists", html.length > 0],
  ["has <canvas> renderer", html.includes("<canvas")],
  ["has title", html.includes("Emberfall Vale")],
  ["offline (no external URLs)", (html.match(/https?:\/\/[^\s"'<>]+/g) ?? []).length === 0],
  ["no external scripts/styles", !/<script[^>]+src=|<link[^>]+href=/i.test(html)],
];
for (const [label, token] of [
  ["4 towns", "TOWNS"],
  ["7 landmarks", "LANDMARKS"],
  ["quest chain", "QUESTS"],
  ["rideable carts", "toggleCart"],
  ["combat", "enemies"],
  ["day/night cycle", "timeOfDay"],
  ["weather", "weather"],
  ["minimap + world map", "drawFullMap"],
  ["collectibles", "shards"],
] as Array<[string, string]>) {
  checks.push([`system: ${label}`, html.includes(token)]);
}
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) failed++;
}
if (failed > 0) {
  console.error(`${failed} check(s) failed; not handing in.`);
  process.exit(1);
}

// Hand in: copy game/ and screenshots/ to the output directory and
// write dossier.json with the scorer's caps.
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
console.log(
  `Emberfall Vale handed in: game/index.html ${Math.round(statSync(gamePath).size / 1024)} KiB, ` +
    `dossier.json ${Math.round(statSync(join(out, "dossier.json")).size / 1024)} KiB in ${out}`,
);
