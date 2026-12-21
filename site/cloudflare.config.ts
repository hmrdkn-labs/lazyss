import { defineConfig } from "cf/config";

// Assets-only Worker; `npm run deploy` builds public/ and runs `cf deploy ./public`.
export default defineConfig({
  worker: {
    name: "lazyss-site",
    compatibilityDate: "2026-11-25",
    workersDev: false,
    previewUrls: false,
    domains: ["lazyss.hamardikan.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: { enabled: false },
  },
});
