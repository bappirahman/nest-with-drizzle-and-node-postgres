import { varchar } from 'drizzle-orm/pg-core';
import { timestamp } from 'drizzle-orm/pg-core';
import { uuid } from 'drizzle-orm/pg-core';
import { pgTable } from 'drizzle-orm/pg-core';

export const userTable = {
  tableName: 'users',
  columns: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
  length: {
    name: 64,
    email: 64,
    password: 64,
  },
};
const { tableName, columns, length } = userTable;

export const users = pgTable(tableName, {
  id: uuid(columns.id).primaryKey().notNull().unique(),
  name: varchar(columns.name, { length: length.name }),
  email: varchar(columns.email, { length: length.email }).notNull(),
  password: varchar(columns.password, { length: length.password }).notNull(),
  createdAt: timestamp(columns.createdAt).defaultNow().notNull(),
  updatedAt: timestamp(columns.updatedAt)
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
