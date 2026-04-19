import { createRoute, z } from "@hono/zod-openapi";
import * as httpStatusCodes from "@/constants/http-status-codes";
import * as httpStatusPhrases from "@/constants/http-status-phrases";
import { insertTaskSchema, patchTaskSchema, selectTaskSchema } from "@/db/schema";
import jsonContent from "@/openapi/helpers/json-content";
import jsonContentOneOf from "@/openapi/helpers/json-content-one-of";
import jsonContentRequired from "@/openapi/helpers/json-content-required";
import createErrorSchema from "@/openapi/schemas/create-error-schema";
import IdParamsSchema from "@/openapi/schemas/id-params";
import { notFoundSchema } from "@/openapi/schemas/not-found";

const tags = ["Tasks"];

export const list = createRoute({
  path: "/tasks",
  method: "get",
  tags,
  responses: {
    [httpStatusCodes.OK]: jsonContent(z.array(selectTaskSchema), "The list of tasks"),
  },
});

export type ListRoute = typeof list;

export const create = createRoute({
  path: "/tasks",
  method: "post",
  request: {
    body: jsonContentRequired(insertTaskSchema, "The task to create"),
  },
  tags,
  responses: {
    [httpStatusCodes.CREATED]: jsonContent(selectTaskSchema, "The created task"),
    [httpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(insertTaskSchema), "The validation error(s)"),
  },
});

export type CreateRoute = typeof create;

export const getOne = createRoute({
  path: "/tasks/{id}",
  method: "get",
  request: {
    params: IdParamsSchema,
  },
  tags,
  responses: {
    [httpStatusCodes.OK]: jsonContent(selectTaskSchema, "The task"),
    [httpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, httpStatusPhrases.NOT_FOUND),
    [httpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "The validation error(s)"),
  },
});

export type GetOneRoute = typeof getOne;

export const patch = createRoute({
  path: "/tasks/{id}",
  method: "patch",
  request: {
    params: IdParamsSchema,
    body: jsonContentRequired(patchTaskSchema, "The task to update"),
  },
  tags,
  responses: {
    [httpStatusCodes.OK]: jsonContent(patchTaskSchema, "The created task"),
    [httpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, httpStatusPhrases.NOT_FOUND),
    [httpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(patchTaskSchema)
        .or(createErrorSchema(IdParamsSchema)),
      "The validation error(s)",
    ),
    // [httpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContentOneOf([
    //   createErrorSchema(IdParamsSchema),
    //   createErrorSchema(patchTaskSchema),
    // ], "The validation error(s)"),
  },
});

export type PatchRoute = typeof patch;

export const remove = createRoute({
  path: "/tasks/{id}",
  method: "delete",
  request: {
    params: IdParamsSchema,
  },
  tags,
  responses: {
    [httpStatusCodes.NO_CONTENT]: { description: "Task deleted" },
    [httpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, httpStatusPhrases.NOT_FOUND),
    [httpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(createErrorSchema(IdParamsSchema), "The validation error(s)"),
  },
});

export type RemoveRoute = typeof remove;
