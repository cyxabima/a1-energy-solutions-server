import { z } from "zod";

const attributeSchema = z.object({
	name: z.string().min(1).max(100),
	type: z.enum(["select", "text", "number"]),
	required: z.boolean(),
	possibleValues: z.array(z.string().min(1).max(200)).default([]),
});

const optionalParentIdSchema = z.preprocess(
	(value) => (value === "" || value === null ? undefined : value),
	z.string().trim().min(1).optional(),
);

export const createCategorySchema = z.object({
	name: z.string().trim().min(2).max(100),
	parentId: optionalParentIdSchema,
	attributes: z.array(attributeSchema).default([]),
});

export const updateCategorySchema = z.object({
	name: z.string().trim().min(2).max(100).optional(),
	attributes: z.array(attributeSchema).optional(),
});

export type CreateCategoryBody = z.infer<typeof createCategorySchema>;
export type UpdateCategoryBody = z.infer<typeof updateCategorySchema>;
