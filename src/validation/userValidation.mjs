import { z } from "zod";

export const userValidation = z.object({
    name: z.string({ required_error: "Name is required" }).min(3, "Name must be at least 3 characters"),
    surname: z.string({ required_error: "Surname is required" }).min(3, "Surname must be at least 3 characters"),
    username: z.string({ required_error: "Username is required" }).min(3, "Username must be at least 3 characters"),
    email: z.string({ required_error: "Email is required" }).email("Invalid email format"),
    password: z.string({ required_error: "Password is required" }).min(8, "Password must be at least 8 characters").max(24)
}).strict();