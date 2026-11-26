import { GebaeckNeuSchema, GebaeckPatchSchema } from './gebaeck-validation.mts';
import {
  badRequest,
  createProblemDetails,
  notFound,
  preconditionFailed,
  preconditionRequired,
  unprocessableContent,
} from '../problem-details.mts';
import { type Context } from 'hono';
import { updateGebaeck } from './update-gebaeck.mts';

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
    return createProblemDetails(c, notFound, 'Die ID ist ungueltig');
  }

  const versionHeader = req.header('If-Match');
  if (versionHeader === undefined) {
    return createProblemDetails(c, preconditionRequired, 'Header "If-Match" fehlt');
  }

  const requestBody = await readJson(c);
  if (requestBody === undefined) {
    return createProblemDetails(c, badRequest, 'Ungueltiges JSON');
  }

  const parsed = schema.safeParse(requestBody);
  if (!parsed.success) {
    const { error } = parsed;
    return createProblemDetails(c, unprocessableContent, error.issues);
  }

  const outcome = await updateGebaeck(id, parsed.data, versionHeader);
  if (outcome.status === 'missing') {
    return createProblemDetails(c, notFound, 'Gebaeck wurde nicht gefunden');
  }
  if (outcome.status === 'invalid' || outcome.status === 'stale') {
    return createProblemDetails(c, preconditionFailed, 'If-Match passt nicht zur Version');
  }

  const { body, header } = c;
  header('ETag', `"${outcome.version}"`);
  return body(null, noContent);
};

export const replaceGebaeck = changeGebaeck(GebaeckNeuSchema);
export const patchGebaeck = changeGebaeck(GebaeckPatchSchema);
