import { validateEnv } from "./env-validation";

export const env = validateEnv(import.meta.env);
