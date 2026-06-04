/**
 * Fallback: if the build still emitted dist/ instead of .vercel/output/, copy the
 * Build Output API layout Vercel expects. Skip when .vercel/output is already valid.
 */
import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = process.cwd();
const out = join(root, ".vercel", "output");
const dist = join(root, "dist");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function replaceWithCopy(source, dest) {
  if (await exists(dest)) {
    await rm(dest, { recursive: true, force: true });
  }
  await mkdir(dirname(dest), { recursive: true });
  await cp(source, dest, { recursive: true, dereference: true });
}

if (process.env.NITRO_PRESET && process.env.NITRO_PRESET !== "vercel") {
  process.exit(0);
}

const funcIndex = join(out, "functions", "__server.func", "index.mjs");
if ((await exists(join(out, "config.json"))) && (await exists(funcIndex))) {
  console.log("[vercel-postbuild] .vercel/output already valid — skip.");
  process.exit(0);
}

if (!(await exists(join(dist, "config.json")))) {
  console.error("[vercel-postbuild] No dist/config.json — cannot assemble output.");
  process.exit(1);
}

await mkdir(out, { recursive: true });
await replaceWithCopy(join(dist, "server"), join(out, "functions", "__server.func"));
if (await exists(join(dist, "client"))) {
  await replaceWithCopy(join(dist, "client"), join(out, "static"));
}
await writeFile(join(out, "config.json"), await readFile(join(dist, "config.json")));

console.log("[vercel-postbuild] Assembled .vercel/output from dist/");
