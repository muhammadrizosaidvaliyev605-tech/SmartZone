

import { Router } from "express";
import { SignUp } from "../auth/SignUp.js";
import { Login } from "../auth/Login.js";

const router = Router();

// Auth routes
router.post("/signup", SignUp);
router.post("/login", Login);

export default router;
