const keycloakPort = '8880';
const realm = 'javascript';

export const keycloakConfig = {
  audience: 'account',
  clientId: 'javascript-client',
  issuer: `http://localhost:${keycloakPort}/realms/${realm}`,
} as const;
