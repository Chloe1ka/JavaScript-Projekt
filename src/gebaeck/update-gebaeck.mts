import { and, eq, sql } from 'drizzle-orm';
import { gebaeckInGebaeck, gebaeckNameInGebaeck, zutatInGebaeck } from '../db/schema.mts';
import { db } from '../config/db.mts';

const versionPattern = /^"(?<version>\d+)"$/u;

export type GebaeckChange = {
  readonly name?: string;
  readonly zutaten?: readonly string[];
};

export type UpdateOutcome =
  | { readonly status: 'invalid' }
  | { readonly status: 'missing' }
  | { readonly status: 'stale' }
  | { readonly status: 'updated'; readonly version: number };

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

const parseVersion = (versionHeader: string) => {
  const match = versionPattern.exec(versionHeader);
  const digits = match?.groups?.version;
  if (digits === undefined) {
    return undefined;
  }
  return Number.parseInt(digits, 10);
};

const writeName = async (tx: Transaction, gebaeckId: number, name: string) => {
  const updated = await tx
    .update(gebaeckNameInGebaeck)
    .set({ name })
    .where(eq(gebaeckNameInGebaeck.gebaeckId, gebaeckId))
    .returning({ id: gebaeckNameInGebaeck.id });
  if (updated.length > 0) {
    return;
  }
  await tx.insert(gebaeckNameInGebaeck).values({ name, gebaeckId });
};

const replaceZutaten = async (tx: Transaction, gebaeckId: number, zutaten: readonly string[]) => {
  await tx.delete(zutatInGebaeck).where(eq(zutatInGebaeck.gebaeckId, gebaeckId));
  if (zutaten.length === 0) {
    return;
  }
  await tx.insert(zutatInGebaeck).values(
    zutaten.map((bezeichnung) => {
      return { bezeichnung, gebaeckId };
    }),
  );
};

const applyChange = async (tx: Transaction, id: number, change: GebaeckChange) => {
  const { name, zutaten } = change;
  if (name !== undefined) {
    await writeName(tx, id, name);
  }
  if (zutaten !== undefined) {
    await replaceZutaten(tx, id, zutaten);
  }
};

const versionOutcome = async (tx: Transaction, id: number): Promise<UpdateOutcome> => {
  const existing = await tx
    .select({ id: gebaeckInGebaeck.id })
    .from(gebaeckInGebaeck)
    .where(eq(gebaeckInGebaeck.id, id));
  if (existing.length === 0) {
    return { status: 'missing' };
  }
  return { status: 'stale' };
};

export const updateGebaeck = (
  id: number,
  change: GebaeckChange,
  versionHeader: string,
): Promise<UpdateOutcome> => {
  const version = parseVersion(versionHeader);
  if (version === undefined || Number.isNaN(version)) {
    return Promise.resolve({ status: 'invalid' });
  }

  return db.transaction(async (tx) => {
    const updated = await tx
      .update(gebaeckInGebaeck)
      .set({
        aktualisiert: sql`now()`,
        version: version + 1,
      })
      .where(and(eq(gebaeckInGebaeck.id, id), eq(gebaeckInGebaeck.version, version)))
      .returning({ version: gebaeckInGebaeck.version });

    const neueVersion = updated[0]?.version;
    if (neueVersion === undefined) {
      return versionOutcome(tx, id);
    }

    await applyChange(tx, id, change);
    return { status: 'updated', version: neueVersion };
  });
};
