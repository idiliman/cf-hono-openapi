import type { Schema } from "hono";
import type { AppBindings, AppOpenApi } from "./types";
import { OpenAPIHono } from "@hono/zod-openapi";
import { requestId } from "hono/request-id";
import notFound from "@/middlewares/not-found";
import onError from "@/middlewares/on-error";
import { pinoLogger } from "@/middlewares/pino-logger";
import defaultHook from "@/openapi/default-hook";

export function createRouter() {
  return new OpenAPIHono<AppBindings>({ defaultHook });
}

export default function createApp() {
  const app = createRouter();

  app.use(requestId());
  app.use(async (c, next) => {
    const logger = pinoLogger().child({ requestId: c.var.requestId });
    c.set("logger", logger);
    const start = Date.now();
    await next();
    logger.info({
      method: c.req.method,
      url: c.req.url,
      status: c.res.status,
      responseTime: Date.now() - start,
    });
  });

  app.notFound(notFound);
  app.onError(onError);

  return app;
}

export function createTestApp<S extends Schema>(router: AppOpenApi<S>) {
  return createApp().route("/", router);
}
