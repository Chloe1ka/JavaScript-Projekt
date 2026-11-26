import { foreignKey, index, integer, pgSchema, text, timestamp, unique } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const gebaeck = pgSchema('gebaeck');

export const gebaeckInGebaeck = gebaeck.table('gebaeck', {
  id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1000 }),
  version: integer().default(0).notNull(),
  erzeugt: timestamp()
    .default(sql`now()`)
    .notNull(),
  aktualisiert: timestamp()
    .default(sql`now()`)
    .notNull(),
});

export const gebaeckNameInGebaeck = gebaeck.table(
  'gebaeck_name',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1000 }),
    name: text().notNull(),
    gebaeckId: integer('gebaeck_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.gebaeckId],
      foreignColumns: [gebaeckInGebaeck.id],
      name: 'gebaeck_name_gebaeck_id_fkey',
    }).onDelete('cascade'),
    unique('gebaeck_name_gebaeck_id_key').on(table.gebaeckId),
  ],
);

export const zutatInGebaeck = gebaeck.table(
  'zutat',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1000 }),
    bezeichnung: text().notNull(),
    gebaeckId: integer('gebaeck_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.gebaeckId],
      foreignColumns: [gebaeckInGebaeck.id],
      name: 'zutat_gebaeck_id_fkey',
    }).onDelete('cascade'),
    index('zutat_gebaeck_id_idx').using('btree', table.gebaeckId.asc().nullsLast()),
  ],
);
