
import express from "express";
import {
  body,
  param,
  validationResult,
} from "express-validator";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  saveOutfit,
  getSavedOutfits,
  getSavedOutfitById,
  deleteSavedOutfit,
} from "../controllers/outfitController.js";

const router = express.Router();

// --------------------------------------------------
// Validation error handler
// --------------------------------------------------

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

// All outfit routes require authentication
router.use(authMiddleware);

// --------------------------------------------------
// GET /api/outfits
// Retrieve all saved outfits
// --------------------------------------------------

router.get("/", getSavedOutfits);

// --------------------------------------------------
// POST /api/outfits
// Save a new outfit
// --------------------------------------------------

router.post(
  "/",
  [
    body("title")
      .isString()
      .withMessage("Title must be a string.")
      .trim()
      .notEmpty()
      .withMessage("Outfit title is required.")
      .isLength({ max: 100 })
      .withMessage("Title cannot exceed 100 characters."),

    body("items")
      .isArray({ min: 1 })
      .withMessage("At least one outfit item is required."),

    body("items.*")
      .isString()
      .withMessage("Each outfit item must be a string.")
      .trim()
      .notEmpty()
      .withMessage("Outfit items cannot be empty.")
      .isLength({ max: 100 })
      .withMessage("Each outfit item cannot exceed 100 characters."),

    body("activity")
      .optional()
      .isIn([
        "Office",
        "College",
        "Casual Outing",
        "Exercise",
        "Travel",
      ])
      .withMessage("Invalid activity preference."),

    body("weatherSnapshot")
      .optional()
      .isObject()
      .withMessage("Weather snapshot must be an object."),

    body("weatherSnapshot.temperature")
      .optional()
      .isFloat()
      .withMessage("Temperature must be a number."),

    body("weatherSnapshot.condition")
      .optional()
      .isString()
      .withMessage("Weather condition must be a string.")
      .trim()
      .isLength({ max: 100 }),

    body("weatherSnapshot.humidity")
      .optional()
      .isInt({ min: 0, max: 100 })
      .withMessage("Humidity must be between 0 and 100."),

    checkValidation,
  ],
  saveOutfit
);

// --------------------------------------------------
// GET /api/outfits/:id
// Retrieve a particular outfit
// --------------------------------------------------

router.get(
  "/:id",
  [
    param("id")
      .isMongoId()
      .withMessage("Invalid outfit ID."),
    checkValidation,
  ],
  getSavedOutfitById
);

// --------------------------------------------------
// DELETE /api/outfits/:id
// Delete a particular outfit
// --------------------------------------------------

router.delete(
  "/:id",
  [
    param("id")
      .isMongoId()
      .withMessage("Invalid outfit ID."),
    checkValidation,
  ],
  deleteSavedOutfit
);

export default router;
