/**
 * Materialize Vercel Build Output API paths under dist/:
 *   functions/__server.func  (from server/)
 *   static/                  (from client/)
 * Vercel Linux builders need real files, not directory junctions.
 */
import { access, cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = join(process.cwd(), "dist");
const configPath = join(root, "config.json");
const serverDir = join(root, "server");
const clientDir = join(root, "client");
const funcDir = join(root, "functions", "__server.func");
const staticDir = join(root, "static");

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

if (!(await exists(configPath)) || !(await exists(serverDir))) {
  console.error(
    "[vercel-postbuild] Missing dist/config.json or dist/server — skip.",
  );
  process.exit(1);
}

await replaceWithCopy(serverDir, funcDir);
if (await exists(clientDir)) {
  await replaceWithCopy(clientDir, staticDir);
}

console.log("[vercel-postbuild] OK:", funcDir, staticDir);
