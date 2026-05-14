import { createEnv } from "@t3-oss/env-core";
import dotenv from "dotenv";
import { app } from "electron";
import { join, resolve } from "node:path";
import z from "zod";

function getEnvFilePaths() {
  if (app.isPackaged) {
    return [join(process.resourcesPath, ".env")];
  }

  const desktopAppRoot = process.cwd();
  const monorepoRoot = resolve(desktopAppRoot, "..", "..");
  return [join(desktopAppRoot, ".env"), join(monorepoRoot, ".env")];
}

dotenv.config({ path: getEnvFilePaths(), quiet: true });

const portSchema = z.coerce.number().int().min(1).max(65535);

export const env = createEnv({
  server: {
    DEV_HOST: z.string().nonempty().optional().default("127.0.0.1"),
    DEV_PORT: portSchema.optional().default(5173),
  },
  runtimeEnv: process.env,
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
