import express from "express";
import { register, login, getMe, logout } from "../controller/user.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", getMe);
router.get("/logout", logout);

export default router;
