import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: { compilerOptions: { incremental: false } },
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ["react", "react-dom"],
  banner: { js: '"use client";' },
  esbuildOptions(options) { options.jsx = "automatic"; },
});
