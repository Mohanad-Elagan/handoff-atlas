// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
//
// Nitro deploy bundle (Vercel preset). `vite build` emits a Vercel-compatible output;
// packaging only — dev and app behavior are unchanged. Public demo needs NO env vars.
// Override preset locally: NITRO_PRESET=cloudflare-module (see wrangler.jsonc).
const nitroPreset = process.env.NITRO_PRESET ?? "vercel";

export default defineConfig({
  nitro: {
    preset: nitroPreset,
    // Lovable defaults to dist/{client,server}; Vercel needs Build Output API at .vercel/output.
    ...(nitroPreset === "vercel" && {
      output: {
        dir: ".vercel/output",
        serverDir: ".vercel/output/functions/__server.func",
        publicDir: ".vercel/output/static",
      },
    }),
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
