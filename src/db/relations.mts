import { gebaeckInGebaeck, gebaeckNameInGebaeck, zutatInGebaeck } from './schema.mts';
import { defineRelations } from 'drizzle-orm';

const schema = {
  gebaeckInGebaeck,
  gebaeckNameInGebaeck,
  zutatInGebaeck,
};

export const relations = defineRelations(schema, (rel) => {
  return {
    gebaeckNameInGebaeck: {
      gebaeckInGebaeck: rel.one.gebaeckInGebaeck({
        from: rel.gebaeckNameInGebaeck.gebaeckId,
        to: rel.gebaeckInGebaeck.id,
      }),
    },
    gebaeckInGebaeck: {
      gebaeckNameInGebaecks: rel.one.gebaeckNameInGebaeck(),
      zutatInGebaecks: rel.many.zutatInGebaeck(),
    },
    zutatInGebaeck: {
      gebaeckInGebaeck: rel.one.gebaeckInGebaeck({
        from: rel.zutatInGebaeck.gebaeckId,
        to: rel.gebaeckInGebaeck.id,
      }),
    },
  };
});
