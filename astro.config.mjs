// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
import { readFile, writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";

// Astro пише порожній alt як голий атрибут; для перевірок доступності лишаємо явне alt="".
const explicitAlt = {
  name: "explicit-alt",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const file = new URL("index.html", dir);
      const html = await readFile(file, "utf8");
      await writeFile(file, html.replace(/<img\b[^>]*>/g, (tag) => tag.replace(/\salt(?=[\s>])/, ' alt=""')));
    },
  },
};

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [explicitAlt],
});
