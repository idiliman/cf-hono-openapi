import { createRoute, z } from "@hono/zod-openapi";
import * as httpStatusCodes from "@/constants/http-status-codes";
import jsonContent from "@/openapi/helpers/json-content";

const tags = ["Tasks"];

export const list = createRoute({
  path: "/tasks",
  method: "get",
  tags,
  responses: {
    [httpStatusCodes.OK]: jsonContent(z.array(z.object({
      id: z.string(),
      name: z.string(),
      done: z.boolean(),
    })), "The list of tasks"),
  },
});

export type ListRoute = typeof list;
