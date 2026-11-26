import { type Context, Hono } from 'hono';

export const app = new Hono();

const hello = (c: Context) => {
  const { req } = c;
  const name = req.query('name') ?? 'World';
  const nachricht = `Hello ${name}`;
  return c.json({ nachricht });
};

app.get('/', hello);
app.get('/hello', hello);
