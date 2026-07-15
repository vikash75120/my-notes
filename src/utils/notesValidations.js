import {z} from 'zod';

export const noteDataSchema = z.object({
    description: z
        .string()
        .trim()
        .min(1, "Description is required")
});

export const noteIdSchema = z.object({
    id: z.coerce.number().int().positive()
});