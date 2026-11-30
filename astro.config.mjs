// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.SITE_URL || "https://blendenglish.example",
  output: "static",
  trailingSlash: "never",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
    }),
  ],
  server: {
    host: true,
    port: 43123,
    allowedHosts: true,
  },
  devToolbar: { enabled: false },
});
