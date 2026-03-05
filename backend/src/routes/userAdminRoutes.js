import express from "express";
import { createUser, deleteUser,  getAllUsers,  updateUser } from "../controllers/userAdminControllers.js";
import { isAdmin, verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/users", verifyToken ,  getAllUsers);
router.post("/users", createUser);
router.put("/users/:id", verifyToken, isAdmin, updateUser);
router.delete("/users/:id", verifyToken, isAdmin, deleteUser);

export default router;
