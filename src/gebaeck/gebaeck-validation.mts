import { z } from 'zod';

const minTextLength = 1;

const nameSchema = z.string().trim().min(minTextLength);
const zutatenSchema = z.array(nameSchema);

export const GebaeckNeuSchema = z
  .strictObject({
    name: nameSchema,
    zutaten: zutatenSchema.optional(),
  })
  .readonly();

export const GebaeckPatchSchema = z
  .strictObject({
    name: nameSchema.optional(),
    zutaten: zutatenSchema.optional(),
  })
  .refine((value) => value.name !== undefined || value.zutaten !== undefined, {
    message: 'Mindestens name oder zutaten',
  })
  .readonly();

export type GebaeckNeu = z.infer<typeof GebaeckNeuSchema>;
export type GebaeckPatch = z.infer<typeof GebaeckPatchSchema>;
