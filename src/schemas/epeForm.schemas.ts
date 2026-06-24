import { z } from "zod";

export const transformerSchema = z.object({
  assetType: z.literal('TRANSFORMER'),
  kvaRating: z.coerce
    .number()
    .positive('KVA Rating must be a positive number'),
  coolingType: z.enum([ 'ONAN', 'ONAF' ], {
    message: 'Cooling Type is required'
  }),
});

export const sectionSchema = z.object({
  assetType: z.literal('SECTION'),
  groundedNeutral: z.boolean(),
  conductorType: z
    .string()
    .min(3, 'Conductor Type must be at least 3 characters'),
});

export const breakerSchema = z.object({
  assetType: z.literal('BREAKER'),
});
