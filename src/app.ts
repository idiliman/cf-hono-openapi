import { OpenAPIHono } from "@hono/zod-openapi";
import notFound from "@middlewares/not-found";
import onError from "@middlewares/on-error";

const app = new OpenAPIHono<{ Bindings: Env }>();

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
