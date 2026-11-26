import { type Context, type Next } from 'hono';
import { createProblemDetails, forbidden, unauthorized } from '../problem-details.mts';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { JOSEError } from 'jose/errors';
import { keycloakConfig } from '../config/keycloak.mts';

const { audience, clientId, issuer } = keycloakConfig;
const jwks = createRemoteJWKSet(new URL(`${issuer}/protocol/openid-connect/certs`));
const algorithms = ['RS256'];
const bearerPrefix = 'Bearer ';

type AccessPayload = {
  resource_access?: Record<string, { roles?: string[] }>;
};

const readToken = (c: Context) => {
  const { req } = c;
  const authorization = req.header('Authorization');
  if (authorization === undefined || !authorization.startsWith(bearerPrefix)) {
    return undefined;
  }
  const token = authorization.slice(bearerPrefix.length);
  if (token.length === 0) {
    return undefined;
  }
  return token;
};

const verifyToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(token, jwks, {
      algorithms,
      audience,
      issuer,
    });
    return payload as AccessPayload;
  } catch (error) {
    if (error instanceof JOSEError) {
      return undefined;
    }
    throw error;
  }
};

const readRoles = (payload: AccessPayload) => {
  const roles = payload.resource_access?.[clientId]?.roles;
  if (!Array.isArray(roles)) {
    return undefined;
  }
  return roles;
};

export const rolesRequired = (role: 'user') => async (c: Context, next: Next) => {
  const token = readToken(c);
  if (token === undefined) {
    return createProblemDetails(c, unauthorized, 'Authorization fehlt im Header');
  }

  const payload = await verifyToken(token);
  if (payload === undefined) {
    return createProblemDetails(c, unauthorized, 'Token nicht (mehr) gueltig');
  }

  const roles = readRoles(payload);
  if (roles === undefined || !roles.includes(role)) {
    return createProblemDetails(c, forbidden, 'Erforderliche Rolle nicht vorhanden');
  }

  return await next();
};
