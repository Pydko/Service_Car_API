import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    userType: { type: String, enum: ["OWNER", "MECHANIC", "ADMIN"], default: "OWNER" }
});

const User = mongoose.model("User", userSchema);
export default User;