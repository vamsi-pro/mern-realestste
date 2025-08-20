import express from "express";
import {
  authController,
  loginController,
  oAuthController,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", authController);
router.post("/login", loginController);
router.post("/google", oAuthController);

export default router;
