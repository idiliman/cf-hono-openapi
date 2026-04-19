import type { CreateRoute, GetOneRoute, ListRoute, PatchRoute, RemoveRoute } from "./tasks.routes";
import type { AppRouteHandler } from "@/lib/types";
import { eq } from "drizzle-orm";
import * as httpStatusCodes from "@/constants/http-status-codes";
import * as httpStatusPhrases from "@/constants/http-status-phrases";
import db from "@/db";
import { tasks } from "@/db/schema";
import { ZOD_ERROR_CODES, ZOD_ERROR_MESSAGES } from "@/lib/constants";

export const list: AppRouteHandler<ListRoute> = async (c) => {
  const result = await db.query.tasks.findMany();
  return c.json(result);
};

export const create: AppRouteHandler<CreateRoute> = async (c) => {
  const task = c.req.valid("json");
  const [inserted] = await db.insert(tasks).values(task).returning();
  return c.json(inserted, httpStatusCodes.CREATED);
};

export const getOne: AppRouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const result = await db.query.tasks.findFirst({ where: eq(tasks.id, id) });

  if (!result) {
    return c.json({ message: httpStatusPhrases.NOT_FOUND }, httpStatusCodes.NOT_FOUND);
  }

  return c.json(result, httpStatusCodes.OK);
};

export const patch: AppRouteHandler<PatchRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const updates = c.req.valid("json");

  if (Object.keys(updates).length === 0) {
    return c.json(
      {
        success: false,
        error: {
          issues: [
            {
              code: ZOD_ERROR_CODES.INVALID_UPDATES,
              path: [],
              message: ZOD_ERROR_MESSAGES.NO_UPDATES,
            },
          ],
          name: "ZodError",
        },
      },
      httpStatusCodes.UNPROCESSABLE_ENTITY,
    );
  }

  const [result] = await db.update(tasks).set(updates).where(eq(tasks.id, id)).returning();

  if (!result) {
    return c.json({ message: httpStatusPhrases.NOT_FOUND }, httpStatusCodes.NOT_FOUND);
  }

  return c.json(result, httpStatusCodes.OK);
};

export const remove: AppRouteHandler<RemoveRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const result = await db.delete(tasks).where(eq(tasks.id, id));

  if (result.rowCount === 0) {
    return c.json({ message: httpStatusPhrases.NOT_FOUND }, httpStatusCodes.NOT_FOUND);
  }

  return c.body(null, httpStatusCodes.NO_CONTENT);
};
