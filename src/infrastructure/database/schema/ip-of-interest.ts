import { sql } from 'drizzle-orm';
import { uniqueIndex } from 'drizzle-orm/pg-core';
import { boolean, index } from 'drizzle-orm/pg-core';
import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const ipOfInterest = pgTable(
  'ip_of_interest',
  {
    id: serial('id').primaryKey(),

    ipAddress: varchar('ip_address', { length: 45 })
      .notNull(),
    reason: text('reason').notNull(),
    severity: varchar('severity', { length: 20 }).notNull(),
    source: varchar('source', { length: 100 }),

    isActive: boolean('is_active').default(true).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    deletedAt: timestamp('deleted_at'),
  }, (table) => [
    index('ip_of_interest_active_index').on(table.isActive),
    uniqueIndex('ip_of_interest_unique_index').on(table.ipAddress)
      .where(sql`${table.deletedAt} IS NULL`),
  ]
);
