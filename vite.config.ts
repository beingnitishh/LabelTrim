import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The site is a single-file app, but the informational pages are real static
// HTML files. Rewrite their clean URLs before Vite's SPA fallback so /about and
// the other requested URLs return the crawlable page rather than index.html.
const staticPagePaths = [
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/how-to-use",
  "/faq",
  "/guides/flipkart-label-printing",
  "/guides/thermal-printer-settings",
  "/guides/label-sizes",
  "/guides/packing-and-dispatch",
  "/guides/label-quality-checklist",
];

function staticPageRoutes(): Plugin {
  const rewrite = (req: { url?: string }, next: () => void) => {
    const url = new URL(req.url ?? "/", "http://labeltrim.local");
    const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/$/, "") : url.pathname;
    if (staticPagePaths.includes(pathname)) {
      req.url = `${pathname}/index.html${url.search}`;
    }
    next();
  };

  return {
    name: "labeltrim-static-page-routes",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => rewrite(req, next));
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => rewrite(req, next));
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticPageRoutes(), viteSingleFile()],
  build: {
    // Chrome 109 is the final Chrome release for Windows 7/8.1 and the oldest
    // browser LabelTrim must run on. Pin the transpile target so esbuild
    // downlevels anything newer (Vite 7's default already ≈ chrome107; this
    // keeps the guarantee explicit). Note: the pdf.js worker is inlined as raw
    // text (?raw) and is NOT processed by this target — it ships verbatim from
    // pdfjs-dist's legacy build, which supports old browsers and bundles its
    // own core-js polyfills (Promise.try, Promise.withResolvers, …).
    target: "chrome109",
  },
  server: {
    // The sandboxed live-preview proxy serves this dev server under a
    // per-session host (https://{port}-{sandbox}.e2b.app); Vite 7 blocks
    // unknown Host headers by default, so allow all hosts in dev only.
    allowedHosts: true,
  },
  preview: {
    // Same sandboxed-proxy consideration as above, for `vite preview` (serves
    // the built single-file dist/index.html).
    allowedHosts: true,
    host: true,
    port: 4173,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
