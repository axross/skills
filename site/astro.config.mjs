import { copyFileSync } from "node:fs";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// Cloudflare answers a missing page with the nearest `404.html`, but Astro
// writes the Japanese one as `ja/404/index.html`.
const japaneseNotFoundPage = {
  name: "japanese-404",
  hooks: {
    "astro:build:done": ({ dir }) => {
      copyFileSync(
        new URL("ja/404/index.html", dir),
        new URL("ja/404.html", dir),
      );
    },
  },
};

export default defineConfig({
  integrations: [
    starlight({
      title: "axross/skills",
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        ja: { label: "日本語", lang: "ja" },
      },
      pagination: false,
      markdown: { headingLinks: false },
      customCss: [
        "@fontsource-variable/geist",
        "@fontsource-variable/geist-mono",
        "./src/styles/site.css",
      ],
      components: {
        Footer: "./src/components/Footer.astro",
        Header: "./src/components/Header.astro",
        MobileMenuToggle: "./src/components/MobileMenuToggle.astro",
        PageSidebar: "./src/components/PageSidebar.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Sidebar: "./src/components/Sidebar.astro",
        TwoColumnContent: "./src/components/TwoColumnContent.astro",
      },
    }),
    japaneseNotFoundPage,
  ],
});
