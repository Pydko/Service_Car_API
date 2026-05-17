import { z } from "zod";

export const vehicleValidation = z.object({
    plate: z.string({ required_error: "Plate is required" }).min(1),
    brand: z.string({ required_error: "Brand is required" }),
    model: z.string({ required_error: "Model is required" }),
    year: z.number({ required_error: "Year is required" }).min(1900).max(new Date().getFullYear()),
    currentKm: z.number({ required_error: "Current KM is required" }).nonnegative(),
    fuelType: z.enum(["gasoline", "diesel", "electric", "hybrid"], { required_error: "Invalid fuel type" })
});