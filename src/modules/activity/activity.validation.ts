import z from "zod";

const activityValidationSchema = z.object({
    id: z.string().optional(),
    name: z.string().trim().min(3, "Name must be at least 3 characters long").max(50, "Name must not exceed 50 characters"),
    description: z.string().trim().min(5, "Description must be at least 5 characters long").max(100, "Description must not exceed 100 characters"),
    image: z.url("Image must be a valid URL"),
    createdAt: z.date().optional(),
})

export const activityValidation = {
    create: activityValidationSchema,
    update: activityValidationSchema.partial()
}

export type ActivityInput = z.infer<typeof activityValidationSchema>;