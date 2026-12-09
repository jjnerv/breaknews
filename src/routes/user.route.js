import { Router } from "express";
import { createUsers, getAllUsers, getUserById, updateUser } from "../controllers/user.controller.js";
import { validId, validUser } from "../middlewares/global.middlewares.js";
import { loginService } from "../services/auth.service.js";

const route = Router();

route.post("/create", createUsers);
route.get("/", getAllUsers);
route.get("/auth", loginService);
route.get("/:id", validId, validUser, getUserById);
route.patch("/:id", validId, validUser, updateUser);

export default route;