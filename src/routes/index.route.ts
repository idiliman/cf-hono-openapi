import { createRoute, z } from "@hono/zod-openapi";
import * as httpStatusCodes from "@/constants/http-status-codes";
import { createRouter } from "@/lib/create-app";
import jsonContent from "@/openapi/helpers/json-content";
import createMessageObjectSchema from "@/openapi/schemas/create-message-object";

const router = createRouter().openapi(createRoute({
  tags: ["Index"],
  method: "get",
  path: "/",
  responses: {
    [httpStatusCodes.OK]: jsonContent(createMessageObjectSchema("Ok"), "API Index"),
  },
}), (c) => {
  return c.json({ message: "ok" }, httpStatusCodes.OK);
});

export default router;
