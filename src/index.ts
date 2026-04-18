import { Hono } from 'hono'


const app = new Hono<{ Bindings: Env }>();

app.get('/', async (c) => {
  const varValue = c.env.MY_VAR
  const apiValue = c.env.API_HOST || 'No API host found'

  return c.json({
    environment: process.env.NODE_ENV,
    SECRET_KEY: process.env.SECRET_KEY,
    MY_SECRET: process.env.MY_SECRET,
    API_TOKEN: process.env.API_TOKEN,
    varValue,
    apiValue,
  }, 200)
})

export default app
