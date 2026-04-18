import { env as cloudflareEnv } from "cloudflare:workers";
import { z } from "zod";

const EnvSchema = z.object({
  ENVIRONMENT: z.enum(["development", "staging", "production"]),
  API_HOST: z.string(),
  MY_SECRET: z.string(),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]),
});

export type env = z.infer<typeof EnvSchema>;

const {
// eslint-disable-next-line ts/no-redeclare
  data: env,
  error,
} = EnvSchema.safeParse(
// eslint-disable-next-line node/no-process-env
  process.env || cloudflareEnv,
);

if (error) {
  console.error("❌ Invalid env:");
  console.error(JSON.stringify(error.flatten().fieldErrors, null, 2));
  process.exit(1);
}

export default env!;
