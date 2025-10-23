import { z } from "zod";
import { UserRole } from "./auth.interface";

const authValidationSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters long")
        .max(20, "Name must not exceed 20 characters"),

    email: z
        .email("Please provide a valid email address")
        .trim()
        .toLowerCase(),

    password: z
        .string()
        .min(4, "Password must be at least 4 characters long")
        .max(32, "Password must be at most 32 characters long"),

    role: z
        .enum([UserRole.ADMIN, UserRole.USER],)
        .default(UserRole.USER),
});

export const userValidation = {
    create: authValidationSchema,
    update: authValidationSchema.partial()
}

export type UserInput = z.infer<typeof authValidationSchema>;


// .regex(/^(?=.*[a-z])/, "Password must include at least one lowercase letter")
// .regex(/(?=.*[A-Z])/, "Password must include at least one uppercase letter")
// .regex(/(?=.*\d)/, "Password must include at least one number")
// .regex(/(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/, "Password must include at least one special char"),