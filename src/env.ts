import { z } from "zod";

const EnvSchema = z.object({
  MY_SECRET: z.string(),
  DATABASE_URL: z.string(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error", "silent"]),
});

export type env = z.infer<typeof EnvSchema>;

const {
// eslint-disable-next-line ts/no-redeclare
  data: env,
  error,
} = EnvSchema.safeParse(
// eslint-disable-next-line node/no-process-env
  process.env,
);

if (error) {
  console.error("❌ Invalid env:");
  console.error(JSON.stringify(error.flatten().fieldErrors, null, 2));
  process.exit(1);
}

export default env!;
