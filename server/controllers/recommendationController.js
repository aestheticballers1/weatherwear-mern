
import User from "../models/User.js";

import { getCurrentWeather } from "../services/weatherService.js";

import {
  generateRecommendations,
} from "../services/recommendationService.js";

// GET /api/recommendations?city=London
export const getRecommendations = async (req, res) => {
  try {
    const { city } = req.query;

    // 1. Retrieve authenticated user
    const user = await User.findById(req.userId).select(
      "preferences"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // 2. Fetch current weather
    const weather = await getCurrentWeather(city);

    // 3. Retrieve saved user preferences
    const preferences = {
      style: user.preferences?.style || "Casual",
      activity: user.preferences?.activity || "Casual Outing",
      audience: user.preferences?.audience || "Unisex",
    };

    // 4. Generate personalized recommendations
    const result = generateRecommendations(
      weather,
      preferences
    );

    // 5. Return response
    return res.status(200).json({
      success: true,
      message: "Personalized clothing recommendations generated successfully.",

      data: {
        location: {
          city: weather.city,
          country: weather.country,
        },

        weather,

        preferences,

        recommendation: result,
      },
    });
  } catch (error) {
    console.error(
      "Recommendation controller error:",
      error.message
    );

    return res.status(error.statusCode || 500).json({
      success: false,
      message:
        error.statusCode && error.statusCode < 500
          ? error.message
          : "Unable to generate clothing recommendations.",
    });
  }
};
