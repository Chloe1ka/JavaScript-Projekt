import { type Context } from 'hono';
import { GebaeckNeuSchema } from './gebaeck-validation.mts';
import { insertGebaeck } from './insert-gebaeck.mts';

const badRequest = 400;
const unprocessableContent = 422;
const created = 201;

export const createGebaeck = async (c: Context) => {
  const { req } = c;
  let requestBody: unknown;
  try {
    requestBody = await req.json();
  } catch {
        return c.json({ title: 'Bad Request' }, badRequest);
  }

  const parsed = GebaeckNeuSchema.safeParse(requestBody);
  if (!parsed.success) {
    const { error } = parsed;
    return c.json({ title: 'Unprocessable Content', detail: error.issues }, unprocessableContent);
  }

  const { name, zutaten } = parsed.data;
  const id = await insertGebaeck({ name, zutaten });
  const location = `${req.url}/${id}`;
  const { header, body } = c;
  header('Location', location);
  return body(null, created);
};
