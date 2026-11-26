import { drizzle } from 'drizzle-orm/node-postgres';

const poolMax = 5;

export const db = drizzle({
  connection: {
    host: 'localhost',
    port: 5432,
    user: 'gebaeck',
    password: 'p',
    database: 'gebaeck',
    max: poolMax,
    ssl: false,
  },
  logger: true,
});
