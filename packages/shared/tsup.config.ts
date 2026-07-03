import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/types/index.ts",
    "src/constants/index.ts",
    "src/validators/index.ts",
  ],

  format: ["esm"], // since you're using "type": "module"
  dts: true,       // generate .d.ts files

  sourcemap: true,
  clean: true,     // clean dist before build
  splitting: false,

  // outDir: "dist",
  // target: "es2020",

  treeshake: true,
  minify: false,   // keep false for libraries (better debugging)
});

