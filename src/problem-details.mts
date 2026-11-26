import { type ClientErrorStatusCode } from 'hono/utils/http-status';
import { type Context } from 'hono';

export const badRequest = 400;
export const unauthorized = 401;
export const forbidden = 403;
export const notFound = 404;
export const preconditionFailed = 412;
export const unprocessableContent = 422;
export const preconditionRequired = 428;

const problemType = 'about:blank';
const problemContentType = 'application/problem+json';
const validationDetail = 'Die Eingabedaten sind ungueltig';

const titles: Record<number, string> = {
  [badRequest]: 'Bad Request',
  [unauthorized]: 'Unauthorized',
  [forbidden]: 'Forbidden',
  [notFound]: 'Not Found',
  [preconditionFailed]: 'Precondition Failed',
  [unprocessableContent]: 'Unprocessable Content',
  [preconditionRequired]: 'Precondition Required',
};

export const createProblemDetails = (
  c: Context,
  status: ClientErrorStatusCode,
  detail?: unknown,
): Response => {
  const title = titles[status] ?? 'Client Error';
  const { req } = c;
  const issues = Array.isArray(detail) ? detail : undefined;
  const problem = {
    type: problemType,
    title,
    status,
    detail: issues === undefined ? detail : validationDetail,
    instance: new URL(req.url).pathname,
    issues,
  };
  return c.json(problem, status, { 'Content-Type': problemContentType });
};
