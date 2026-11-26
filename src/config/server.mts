const tlsVersion = 'TLSv1.3' as const;

export const serverConfig = {
  port: 3000,
  tlsVersion,
  allowHTTP1: true,
};
