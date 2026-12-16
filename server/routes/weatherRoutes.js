
import express from "express";
import { query, param, body, validationResult } from "express-validator";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getCurrentWeather,
  getForecast,
  getWeatherHistory,
  getWeatherHistoryById,
  saveWeatherHistory,
  deleteWeatherHistory,
} from "../controllers/weatherController.js";

const router = express.Router();

// Handle express-validator errors
const checkValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

// Public: Get current weather
router.get(
  "/current",
  [
    query("city")
      .trim()
      .notEmpty()
      .withMessage("City name is required.")
      .isLength({ max: 100 })
      .withMessage("City name cannot exceed 100 characters."),
    checkValidation,
  ],
  getCurrentWeather
);

// Public: Get five-day forecast
router.get(
  "/forecast",
  [
    query("city")
      .trim()
      .notEmpty()
      .withMessage("City name is required.")
      .isLength({ max: 100 })
      .withMessage("City name cannot exceed 100 characters."),
    checkValidation,
  ],
  getForecast
);

// All history routes require authentication
router.use("/history", authMiddleware);

// Get authenticated user's history
router.get("/history", getWeatherHistory);

// Get a particular history record
router.get(
  "/history/:id",
  [
    param("id")
      .isMongoId()
      .withMessage("Invalid weather history ID."),
    checkValidation,
  ],
  getWeatherHistoryById
);

// Save a weather search
router.post(
  "/history",
  [
    body("city")
      .isString()
      .withMessage("City must be a string.")
      .trim()
      .notEmpty()
      .withMessage("City name is required.")
      .isLength({ max: 100 })
      .withMessage("City name cannot exceed 100 characters."),

    body("country")
      .isString()
      .withMessage("Country must be a string.")
      .trim()
      .notEmpty()
      .withMessage("Country is required.")
      .isLength({ max: 100 })
      .withMessage("Country cannot exceed 100 characters."),

    body("temperature")
      .isFloat()
      .withMessage("Temperature must be a number."),

    body("feelsLike")
      .isFloat()
      .withMessage("Feels-like temperature must be a number."),

    body("humidity")
      .isInt({ min: 0, max: 100 })
      .withMessage("Humidity must be between 0 and 100."),

    body("windSpeed")
      .isFloat({ min: 0 })
      .withMessage("Wind speed must be zero or greater."),

    body("rainChance")
      .optional({ nullable: true })
      .isFloat({ min: 0, max: 100 })
      .withMessage("Rain probability must be between 0 and 100."),

    body("weatherCondition")
      .isString()
      .withMessage("Weather condition must be a string.")
      .trim()
      .notEmpty()
      .withMessage("Weather condition is required.")
      .isLength({ max: 100 }),

    body("recommendation")
      .optional()
      .isString()
      .withMessage("Recommendation must be a string.")
      .isLength({ max: 2000 })
      .withMessage("Recommendation is too long."),

    checkValidation,
  ],
  saveWeatherHistory
);

// Delete a particular history record
router.delete(
  "/history/:id",
  [
    param("id")
      .isMongoId()
      .withMessage("Invalid weather history ID."),
    checkValidation,
  ],
  deleteWeatherHistory
);

export default router;
