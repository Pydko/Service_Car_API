import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import dotenv from "dotenv";
dotenv.config();

import { connectDb } from "./db/connectDb.mjs";
import { globalError } from "./util/globalError.mjs";
import userRoutes from "./links/routers/userRoutes.mjs";
import vehicleRoutes from "./links/routers/vehicleRoutes.mjs";
import serviceRoutes from "./links/routers/serviceRoutes.mjs";


const server = express();

server.use(express.json());
server.use(cookieParser());
server.use(
    session({
        secret: process.env.JWT_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 7 * 24 * 60 * 60 * 1000,
        },
    })
);
server.use("/api/users", userRoutes);
server.use("/api/vehicles", vehicleRoutes);
server.use("/api/services", serviceRoutes);
server.use(globalError);




const PORT = process.env.PORT || 3000;

const start = async () => {
    try {
        await connectDb(process.env.MONGO_URI);
        server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error("Server start failed:", err.message);
        process.exit(1);
    }
};

start();
