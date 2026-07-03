import express from "express";
import * as controller from "./auth.controller.js";
import {
  registerValidation,
  loginValidation,
} from "./auth.validation.js";

const router = express.Router();

router.post("/register", registerValidation, controller.register);
router.post("/login", loginValidation, controller.login);

export default router;