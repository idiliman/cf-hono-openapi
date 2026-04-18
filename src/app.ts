import type { RequestIdVariables } from "hono/request-id";
import type { Logger } from "pino";
import { OpenAPIHono } from "@hono/zod-openapi";
import notFound from "@middlewares/not-found";
import onError from "@middlewares/on-error";
import { pinoLogger } from "@middlewares/pino-logger";
import { requestId } from "hono/request-id";

const app = new OpenAPIHono<{
  Bindings: Env;
  Variables: RequestIdVariables & { logger: Logger };
}>();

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

app.get("/", async (c) => {
  return c.json({
    environment: c.env.ENVIRONMENT,
    MY_SECRET: process.env.MY_SECRET,
    API_HOST: c.env.API_HOST,
  }, 200);
});

app.get("error", async () => {
  throw new Error("Test error");
});

app.notFound(notFound);
app.onError(onError);

export default app;
