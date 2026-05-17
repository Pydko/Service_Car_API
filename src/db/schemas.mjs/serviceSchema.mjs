import mongoose from "mongoose";

export const serviceSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true
    },
    serviceType: {
        type: String,
        enum: ["maintenance", "repair", "tire", "other"],
        default: "other",
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    status: {
        type: String,
        enum: ["pending", "in_progress", "completed"],
        default: "pending",
    },
    serviceDate: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });

const Service = mongoose.model("Service", serviceSchema);
export default Service;