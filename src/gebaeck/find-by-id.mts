import { gebaeckInGebaeck, gebaeckNameInGebaeck } from '../db/schema.mts';
import { db } from '../config/db.mts';
import { eq } from 'drizzle-orm';

export const findGebaeckById = async (id: number) => {
  const rows = await db
    .select({
      id: gebaeckInGebaeck.id,
      version: gebaeckInGebaeck.version,
      name: gebaeckNameInGebaeck.name,
    })
    .from(gebaeckInGebaeck)
    .leftJoin(gebaeckNameInGebaeck, eq(gebaeckNameInGebaeck.gebaeckId, gebaeckInGebaeck.id))
    .where(eq(gebaeckInGebaeck.id, id));

  return rows[0];
};
