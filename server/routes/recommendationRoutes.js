
import express from "express";
import { query } from "express-validator";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getRecommendations,
} from "../controllers/recommendationController.js";

import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

// All recommendation endpoints require authentication
router.use(authMiddleware);

// GET /api/recommendations?city=London
router.get(
  "/",
  [
    query("city")
      .trim()
      .notEmpty()
      .withMessage("City name is required.")
      .isLength({ max: 100 })
      .withMessage("City name cannot exceed 100 characters."),
  ],
  validateRequest,
  getRecommendations
);

export default router;
