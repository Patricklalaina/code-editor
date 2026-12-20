// Enforces the project rule: every React component file is at most 25 lines
// (comments and blank lines included). Run with `npm run check:size`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_LINES = 25;
const ROOT = new URL("../src", import.meta.url).pathname;

/** Recursively lists every .jsx file under `dir`. */
function listComponents(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listComponents(path);
    return path.endsWith(".jsx") ? [path] : [];
  });
}

const tooLong = listComponents(ROOT)
  .map((path) => ({ path, lines: readFileSync(path, "utf8").trimEnd().split("\n").length }))
  .filter(({ lines }) => lines > MAX_LINES);

for (const { path, lines } of tooLong) {
  console.error(`✕ ${path.replace(ROOT, "src")} has ${lines} lines (max ${MAX_LINES})`);
}
console.log(tooLong.length ? "Component size check failed." : `✓ All components are ≤ ${MAX_LINES} lines.`);
process.exit(tooLong.length ? 1 : 0);
