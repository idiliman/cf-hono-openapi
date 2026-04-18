import pino from "pino";

export function pinoLogger() {
  return pino({
    level: "info",
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
      },
    },
  });
}
