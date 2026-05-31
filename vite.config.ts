// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
//
// `nitro: true` enables the Nitro deploy build (cloudflare-module preset) so that
// `vite build` emits a deployable Cloudflare Worker bundle plus a generated deploy
// config. Without it the production build only emits SSR assets and is not
// directly deployable. This affects packaging only — dev and app behavior are
// unchanged. The public demo still requires NO environment variables.
export default defineConfig({
  nitro: true,
  tanstackStart: {
    server: { entry: "server" },
  },
});
