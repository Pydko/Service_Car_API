import mongoose from "mongoose";

export const vehicleSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    plate: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    currentKm: { type: Number, required: true },
    fuelType: { type: String, enum: ["gasoline", "diesel", "electric", "hybrid"] },
    createdAt: { type: Date, default: Date.now }
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);
export default Vehicle;