/**
 * Nitro's Vercel preset routes catch-all traffic to /__server, which maps to
 * functions/__server.func in the Build Output API. The Vite integration emits
 * the server bundle at dist/server without creating that function directory when
 * observability routes are empty. This script links dist/server and dist/client
 * into the layout Vercel expects (functions + static).
 */
import { access, cp, mkdir, symlink } from "node:fs/promises";
import { dirname, join, relative } from "node:path";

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

async function linkOrCopy(target, linkPath) {
  if (await exists(linkPath)) return;
  await mkdir(dirname(linkPath), { recursive: true });
  const linkTarget =
    "./" + relative(dirname(linkPath), target).replace(/\\/g, "/");
  try {
    await symlink(linkTarget, linkPath, "junction");
  } catch {
    await cp(target, linkPath, { recursive: true });
  }
}

if (process.env.NITRO_PRESET && process.env.NITRO_PRESET !== "vercel") {
  process.exit(0);
}

if (!(await exists(configPath)) || !(await exists(serverDir))) {
  process.exit(0);
}

await linkOrCopy(serverDir, funcDir);
await linkOrCopy(clientDir, staticDir);
