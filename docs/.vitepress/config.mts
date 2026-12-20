import { defineConfig } from "vitepress";
import { youtube } from "./youtube.mts";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/docs/",
  title: "海城中高物理部 教材サイト",
  description: "物理部の講座資料",
  markdown: {
    math: true,
    config(md) {
      md.use(youtube);
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "ホーム", link: "/" },
    ],

    sidebar: [
    ],

    docFooter: {
      prev: "前のページ",
      next: "次のページ",
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/kaijo-physics" },
    ],
  },
});
