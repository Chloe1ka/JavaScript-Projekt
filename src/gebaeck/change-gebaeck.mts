import { GebaeckNeuSchema, GebaeckPatchSchema } from './gebaeck-validation.mts';
import { type Context } from 'hono';
import { updateGebaeck } from './update-gebaeck.mts';

const badRequest = 400;
const unprocessableContent = 422;
const preconditionRequired = 428;
const preconditionFailed = 412;
const noContent = 204;
const radix = 10;

type ChangeSchema = typeof GebaeckNeuSchema | typeof GebaeckPatchSchema;

const readJson = async (c: Context) => {
  const { req } = c;
  try {
    return await req.json();
  } catch {
    return undefined;
  }
};

const changeGebaeck = (schema: ChangeSchema) => async (c: Context) => {
  const { req } = c;
  const id = Number.parseInt(req.param('id') ?? '', radix);
  if (Number.isNaN(id)) {
    return c.notFound();
  }

  const versionHeader = req.header('If-Match');
  if (versionHeader === undefined) {
    return c.json(
      { detail: 'Header "If-Match" fehlt', title: 'Precondition Required' },
      preconditionRequired,
    );
  }

  const requestBody = await readJson(c);
  if (requestBody === undefined) {
    return c.json({ title: 'Bad Request' }, badRequest);
  }

  const parsed = schema.safeParse(requestBody);
  if (!parsed.success) {
    const { error } = parsed;
    return c.json({ detail: error.issues, title: 'Unprocessable Content' }, unprocessableContent);
  }

  const outcome = await updateGebaeck(id, parsed.data, versionHeader);
  if (outcome.status === 'missing') {
    return c.notFound();
  }
  if (outcome.status === 'invalid' || outcome.status === 'stale') {
    return c.json(
      { detail: 'If-Match passt nicht zur Version', title: 'Precondition Failed' },
      preconditionFailed,
    );
  }

  const { body, header } = c;
  header('ETag', `"${outcome.version}"`);
  return body(null, noContent);
};

export const replaceGebaeck = changeGebaeck(GebaeckNeuSchema);
export const patchGebaeck = changeGebaeck(GebaeckPatchSchema);
