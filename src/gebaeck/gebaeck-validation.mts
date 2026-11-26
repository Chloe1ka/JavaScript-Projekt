import { z } from 'zod';

const minTextLength = 1;

export const GebaeckNeuSchema = z
  .strictObject({
    name: z.string().trim().min(minTextLength),
    zutaten: z.array(z.string().trim().min(minTextLength)).optional(),
  })
  .readonly();

export type GebaeckNeu = z.infer<typeof GebaeckNeuSchema>;
