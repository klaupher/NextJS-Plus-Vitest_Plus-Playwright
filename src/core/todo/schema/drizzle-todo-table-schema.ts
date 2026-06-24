import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as s from 'drizzle-orm/sqlite-core';

export const todoTable = s.sqliteTable('todo', {
  id: s.text('id').primaryKey(),
  description: s.text('description').notNull().unique(),
  createdAt: s.text('created_at').notNull(),
});

export type TodoTableSelectModel = InferSelectModel<typeof todoTable>;
export type TodoTableInsertModel = InferInsertModel<typeof todoTable>;
