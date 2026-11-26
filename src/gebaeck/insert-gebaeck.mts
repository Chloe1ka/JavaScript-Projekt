import { gebaeckInGebaeck, gebaeckNameInGebaeck, zutatInGebaeck } from '../db/schema.mts';
import { type GebaeckNeu } from './gebaeck-validation.mts';
import { db } from '../config/db.mts';

const neueVersion = 0;

export const insertGebaeck = async ({ name, zutaten }: GebaeckNeu) => {
  const id = await db.transaction(async (tx) => {
    const inserted = await tx
      .insert(gebaeckInGebaeck)
      .values({ version: neueVersion })
      .returning({ id: gebaeckInGebaeck.id });
    const gebaeckId = inserted[0]?.id;
    if (gebaeckId === undefined) {
      throw new Error('Gebaeck wurde nicht angelegt');
    }

    await tx.insert(gebaeckNameInGebaeck).values({ name, gebaeckId });

    const bezeichnungen = zutaten ?? [];
    if (bezeichnungen.length > 0) {
      await tx.insert(zutatInGebaeck).values(
        bezeichnungen.map((bezeichnung) => {
          return { bezeichnung, gebaeckId };
        }),
      );
    }

    return gebaeckId;
  });

  return id;
};
