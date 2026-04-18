import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/", async (c) => {
  return c.json({
    environment: c.env.ENVIRONMENT,
    MY_SECRET: process.env.MY_SECRET,
    API_HOST: c.env.API_HOST,
  }, 200);
});

export default app;
