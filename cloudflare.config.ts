import { defineConfig } from "cf/config";

// Static files only, without a Worker script. Workers Builds deploys main with `npm run cf:deploy`.
// Do not add an `entrypoint` or `runWorkerFirst`: Cloudflare skips dist/_redirects for a request that a Worker script
// handles, so the 143 /blog/* redirects would stop.
export default defineConfig({
  worker: {
    name: "risanb-com",
    compatibilityDate: "2026-09-21",
    domains: ["risanb.com"],
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
