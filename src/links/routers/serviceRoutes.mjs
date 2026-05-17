import express from "express";
import {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService,
} from "../controllers/serviceController.mjs";
import { serviceValidation } from "../../validation/serviceValidation.mjs";
import { validate } from "../../middleware/validate.mjs";
import { verifyToken } from "../../util/token.mjs";
import { mechanicHandler } from "../../util/authHandler.mjs";

const serviceRoutes = express.Router();

serviceRoutes.use(verifyToken);

serviceRoutes.post("/", mechanicHandler, validate(serviceValidation), createService);
serviceRoutes.get("/", getAllServices);
serviceRoutes.get("/:id", getServiceById);
serviceRoutes.put("/:id", mechanicHandler, updateService);
serviceRoutes.delete("/:id", mechanicHandler, deleteService);

export default serviceRoutes;
