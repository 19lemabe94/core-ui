import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    styles: "src/styles/index.css",
  },
  format: ["esm"],
  dts: {
    entry: ["src/index.ts"],
  },
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
});