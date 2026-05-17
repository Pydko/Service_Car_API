import express from "express";
import { register, login, logout, refresh } from "../controllers/userController.mjs";
import { userValidation } from "../../validation/userValidation.mjs";
import { validate } from "../../middleware/validate.mjs";

const userRoutes = express.Router();

userRoutes.post("/register", validate(userValidation), register);
userRoutes.post("/login", login);
userRoutes.post("/logout", logout);
userRoutes.get("/refresh", refresh);

export default userRoutes;
