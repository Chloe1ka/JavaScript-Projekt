import { badRequest, createProblemDetails, unprocessableContent } from '../problem-details.mts';
import { type Context } from 'hono';
import { GebaeckNeuSchema } from './gebaeck-validation.mts';
import { insertGebaeck } from './insert-gebaeck.mts';

const created = 201;

export const createGebaeck = async (c: Context) => {
  const { req } = c;
  let requestBody: unknown;
  try {
    requestBody = await req.json();
  } catch {
    return createProblemDetails(c, badRequest, 'Ungueltiges JSON');
  }

  const parsed = GebaeckNeuSchema.safeParse(requestBody);
  if (!parsed.success) {
    const { error } = parsed;
    return createProblemDetails(c, unprocessableContent, error.issues);
  }

  const { name, zutaten } = parsed.data;
  const id = await insertGebaeck({ name, zutaten });
  const location = `${req.url}/${id}`;
  const { header, body } = c;
  header('Location', location);
  return body(null, created);
};
