import z from "zod";

export const EditUserProfileSchema = z.object({
    email: z.email().min(1, "Email is required"),
    name: z.string().min(1, "Name is required"),
});