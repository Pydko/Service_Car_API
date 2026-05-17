import { z } from "zod";

export const serviceValidation = z.object({
    vehicleId: z.string({ required_error: "Vehicle ID is required" }),
    serviceType: z.enum(["maintenance", "repair", "tire", "other"], { required_error: "Service type is required" }),
    description: z.string().min(5).max(200).optional(),
    price: z.coerce.number().min(0, "Price must be positive"),
    status: z.enum(["pending", "in_progress", "completed"], { required_error: "Status is required" }),
    serviceDate: z.coerce.date().optional(),
});