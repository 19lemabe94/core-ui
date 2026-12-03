import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
      styles: "src/styles/index.css",
    },
    format: ["esm"],
    dts: {
      entry: ["src/index.ts"],
    },
    banner: {
      js: '"use client";',
    },
    sourcemap: true,
    clean: false,
    external: ["react", "react-dom"],
  },
  {
    entry: {
      trypage: "src/trypage.tsx",
    },
    format: ["iife"],
    platform: "browser",
    noExternal: [/.*/],
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    clean: false,
  },
]);