import { createEnv } from "@t3-oss/env-core";
import z from "zod";

const portSchema = z.coerce.number().int().min(1).max(65535);

export function validateEnv(env: Record<string, string>) {
  return createEnv({
    client: {
      VITE_CONVEX_URL: z.url().nonempty(),
    },
    server: {
      DEV_HOST: z.string().nonempty().optional().default("127.0.0.1"),
      DEV_PORT: portSchema.optional().default(5173),
    },
    clientPrefix: "VITE_",
    runtimeEnv: env,
    skipValidation: !!env.SKIP_ENV_VALIDATION,
    emptyStringAsUndefined: true,
  });
}
