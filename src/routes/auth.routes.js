import express from "express";
import { validate } from "../middlewares/validate.middleware.js";
import { registerValidator, loginValidator } from "../utils/validators.js";
import {
  register,
  login,
  refreshToken,
  logout,
  forgotPassword,
  verifyCode,
  changePassword,
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", validate(registerValidator), register);
router.post("/login", validate(loginValidator), login);
router.post("/refresh-token", refreshToken);
router.post("/logout", logout);
router.post("/forgot-password", forgotPassword);
router.post("/verify-code", verifyCode);
router.post("/change-password", changePassword);

export default router;
