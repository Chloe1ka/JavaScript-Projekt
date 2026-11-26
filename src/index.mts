import { app } from './app.mts';
import { createSecureServer } from 'node:http2';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { serverConfig } from './config/server.mts';

const { fetch } = app;
const { allowHTTP1, port, tlsVersion } = serverConfig;

const tlsDir = join(import.meta.dirname, 'config', 'tls');
const key = await readFile(join(tlsDir, 'key.pem'));
const cert = await readFile(join(tlsDir, 'certificate.crt'));

const nodeServer = await import('@hono/node-server');

nodeServer.serve(
  {
    fetch,
    port,
    createServer: createSecureServer,
    serverOptions: {
      key,
      cert,
      allowHTTP1,
      minVersion: tlsVersion,
      maxVersion: tlsVersion,
    },
  },
  (info) => {
    console.log(`Der Server ist gestartet: https://localhost:${info.port}/hello`);
  },
);
