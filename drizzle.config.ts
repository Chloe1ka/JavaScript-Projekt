import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import process from 'node:process';

const { DATABASE_URL } = process.env;
if (DATABASE_URL === undefined) {
    throw new Error('DATABASE_URL ist nicht gesetzt in .env');
}

export default defineConfig({
    dialect: 'postgresql',
    dbCredentials: {
        url: DATABASE_URL,
    },
    schemaFilter: ['gebaeck'],
    out: './drizzle',
    schema: 'src/db/schema.mts',
});
