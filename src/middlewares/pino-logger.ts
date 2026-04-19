import pino from "pino";
import env from "@/env";

export function pinoLogger() {
  return pino({
    level: env.LOG_LEVEL || "info",
  });
}
