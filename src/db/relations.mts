import { defineRelations } from "drizzle-orm";
import * as schema from "./schema.mts";

export const relations = defineRelations(schema, (r) => ({
	gebaeckNameInGebaeck: {
		gebaeckInGebaeck: r.one.gebaeckInGebaeck({
			from: r.gebaeckNameInGebaeck.gebaeckId,
			to: r.gebaeckInGebaeck.id
		}),
	},
	gebaeckInGebaeck: {
		gebaeckNameInGebaecks: r.one.gebaeckNameInGebaeck(),
		zutatInGebaecks: r.many.zutatInGebaeck(),
	},
	zutatInGebaeck: {
		gebaeckInGebaeck: r.one.gebaeckInGebaeck({
			from: r.zutatInGebaeck.gebaeckId,
			to: r.gebaeckInGebaeck.id
		}),
	},
}))
