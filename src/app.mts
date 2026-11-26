import { type Context, Hono } from 'hono';
import { createProblemDetails, notFound } from './problem-details.mts';
import { patchGebaeck, replaceGebaeck } from './gebaeck/change-gebaeck.mts';
import { createGebaeck } from './gebaeck/create-gebaeck.mts';
import { findGebaeckById } from './gebaeck/find-by-id.mts';
import { rolesRequired } from './security/roles-required.mts';

export const app = new Hono();

const hello = (c: Context) => {
  const { req } = c;
  const name = req.query('name') ?? 'World';
  const nachricht = `Hello ${name}`;
  return c.json({ nachricht });
};

const radix = 10;

app.get('/gebaeck/:id', async (c) => {
  const { req } = c;
  const id = Number.parseInt(req.param('id'), radix);
  if (Number.isNaN(id)) {
    return createProblemDetails(c, notFound, 'Die ID ist ungueltig');
  }

  const gebaeck = await findGebaeckById(id);
  if (gebaeck === undefined) {
    return createProblemDetails(c, notFound, 'Gebaeck wurde nicht gefunden');
  }

  const { version } = gebaeck;
  const etag = `"${version}"`;
  const ifNoneMatch = req.header('If-None-Match');
  if (ifNoneMatch === etag) {
    return c.body(null, 304);
  }

  const { header, json } = c;
  header('ETag', etag);
  return json(gebaeck);
});

app.post('/gebaeck', rolesRequired('user'), createGebaeck);
app.put('/gebaeck/:id', replaceGebaeck);
app.patch('/gebaeck/:id', patchGebaeck);

app.get('/', hello);
app.get('/hello', hello);

app.notFound((c) => createProblemDetails(c, notFound, 'Die Ressource wurde nicht gefunden'));
