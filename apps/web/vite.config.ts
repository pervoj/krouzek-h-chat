import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import tanstackRouter from "@tanstack/router-plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";
import { validateEnv } from "./src/env-validation.ts";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const monorepoRoot = resolve(__dirname, "../..");
  const env = validateEnv({
    ...loadEnv(mode, monorepoRoot, ""),
    ...loadEnv(mode, __dirname, ""),
  });

  return {
    server: { host: env.DEV_HOST, port: env.DEV_PORT },
    base: "./",
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
      }),
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
      },
    },
  };
});
