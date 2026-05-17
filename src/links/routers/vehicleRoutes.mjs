import express from "express";
import {
    addVehicle,
    getVehicle,
    getVehicleById,
    updateVehicle,
    deleteVehicleById,
} from "../controllers/vehicleController.mjs";
import { vehicleValidation } from "../../validation/vehicleValidation.mjs";
import { validate } from "../../middleware/validate.mjs";
import { verifyToken } from "../../util/token.mjs";

const vehicleRoutes = express.Router();

vehicleRoutes.use(verifyToken);

vehicleRoutes.post("/", validate(vehicleValidation), addVehicle);
vehicleRoutes.get("/", getVehicle);
vehicleRoutes.get("/:id", getVehicleById);
vehicleRoutes.put("/:id", updateVehicle);
vehicleRoutes.delete("/:id", deleteVehicleById);

export default vehicleRoutes;
