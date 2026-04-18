import { env } from "cloudflare:workers";
import pino from "pino";

export function pinoLogger() {
  return pino({
    level: env.LOG_LEVEL || "info",
  });
}
