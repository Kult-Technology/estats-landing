import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // The dev server's port, as .claude/launch.json expects it
  server: { port: 8080 },
  plugins: [
    tanstackStart({
      // TanStack Start's server entry is src/server.ts (our SSR error wrapper); nitro builds from it
      server: { entry: "server" },
    }),
    viteReact(),
    // The build Vercel deploys: .vercel/output. The feature pages lived under /funkcje until 2026-12-01; their
    // old addresses (and anything linked or indexed there) move for good to /funkcjonalnosci.
    nitro({
      preset: "vercel",
      routeRules: {
        "/funkcje": { redirect: { to: "/funkcjonalnosci", status: 301 } },
        "/funkcje/**": { redirect: { to: "/funkcjonalnosci/**", status: 301 } },
      },
    }),
  ],
});
