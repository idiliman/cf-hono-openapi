import { sql } from "drizzle-orm";
import { boolean, date, integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const tasks = pgTable("tasks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  done: boolean().notNull().default(false),
  updatedAt: date().default(sql`(CURRENT_TIMESTAMP)`).$onUpdate(() => sql`(CURRENT_TIMESTAMP)`),
  createdAt: date().default(sql`(CURRENT_TIMESTAMP)`),
});

export const selectTaskSchema = createSelectSchema(tasks);
export const insertTaskSchema = createInsertSchema(tasks, {
  name: schema => schema.min(1),
}).omit({
  createdAt: true,
  updatedAt: true,
});
export const patchTaskSchema = insertTaskSchema.partial();
