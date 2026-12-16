
import express from "express";
import { body } from "express-validator";

import {
  registerUser,
  loginUser,
  getCurrentUser
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

// Register
router.post(
  "/register",
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage("Name must be between 2 and 50 characters"),

    body("email")
      .isEmail()
      .withMessage("Enter a valid email address")
      .normalizeEmail(),

    body("password")
      .isString()
      .isLength({ min: 8, max: 72 })
      .withMessage("Password must be between 8 and 72 characters"),

    body("preferences")
      .optional()
      .isObject()
      .withMessage("Preferences must be an object"),

    body("preferences.style")
      .optional()
      .isIn(["Casual", "Formal", "Sporty", "Traditional", "Minimal"])
      .withMessage("Invalid clothing style"),

    body("preferences.activity")
      .optional()
      .isIn(["Office", "College", "Casual Outing", "Exercise", "Travel"])
      .withMessage("Invalid activity"),

    body("preferences.audience")
      .optional()
      .isIn(["Men", "Women", "Unisex"])
      .withMessage("Invalid audience preference"),

    validateRequest
  ],
  registerUser
);

// Login
router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage("Enter a valid email address")
      .normalizeEmail(),

    body("password")
      .isString()
      .notEmpty()
      .withMessage("Password is required"),

    validateRequest
  ],
  loginUser
);

// Current logged-in user
router.get("/me", protect, getCurrentUser);

export default router;
