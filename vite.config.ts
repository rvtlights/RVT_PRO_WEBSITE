import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ isSsrBuild }) => ({
  // "/" for the custom domain (rvtlightspro.com). Set SITE_BASE to deploy
  // under a sub-path, e.g. the GitHub Pages project URL
  // /RVT_PRO_WEBSITE/. Surfaces to the app as import.meta.env.BASE_URL.
  base: process.env.SITE_BASE || "/",

  plugins: [react()],

  resolve: {
    dedupe: ["react", "react-dom", "react-router-dom"],
    alias: {
      "@": path.resolve(__dirname, "./src")
    }
  },

  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom", "motion/react"]
  },

  server: {
    host: process.env.HOST || "0.0.0.0",
    port: parseInt(process.env.PORT || "5173")
  },

  preview: {
    host: process.env.HOST || "0.0.0.0",
    port: parseInt(process.env.PORT || "5173")
  },

  // The client build is the shipped site. The SSR build is a build-time-only
  // artifact consumed by scripts/prerender.ts to render static HTML for each
  // route, then discarded — no server runs in production (see README).
  build: isSsrBuild
    ? {
        outDir: "dist/.prerender",
        emptyOutDir: true,
        copyPublicDir: false,
        ssr: "src/entry-server.tsx",
        rollupOptions: {
          output: {
            format: "es",
            entryFileNames: "entry-server.mjs"
          }
        }
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
        copyPublicDir: true,
        rollupOptions: {
          output: {
            manualChunks: {
              "react-vendor": ["react", "react-dom"],
              "radix-ui": [
                "@radix-ui/react-accordion",
                "@radix-ui/react-alert-dialog",
                "@radix-ui/react-aspect-ratio",
                "@radix-ui/react-avatar",
                "@radix-ui/react-checkbox",
                "@radix-ui/react-collapsible",
                "@radix-ui/react-context-menu",
                "@radix-ui/react-dialog",
                "@radix-ui/react-dropdown-menu",
                "@radix-ui/react-hover-card",
                "@radix-ui/react-label",
                "@radix-ui/react-menubar",
                "@radix-ui/react-navigation-menu",
                "@radix-ui/react-popover",
                "@radix-ui/react-progress",
                "@radix-ui/react-scroll-area",
                "@radix-ui/react-select",
                "@radix-ui/react-separator",
                "@radix-ui/react-slider",
                "@radix-ui/react-slot",
                "@radix-ui/react-switch",
                "@radix-ui/react-tabs",
                "@radix-ui/react-toast",
                "@radix-ui/react-toggle",
                "@radix-ui/react-toggle-group",
                "@radix-ui/react-tooltip"
              ],
              query: ["@tanstack/react-query"]
            }
          }
        }
      }
}));
