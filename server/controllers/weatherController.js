
import mongoose from "mongoose";
import WeatherHistory from "../models/WeatherHistory.js";

import {
  getCurrentWeather as fetchCurrentWeather,
  getFiveDayForecast,
} from "../services/weatherService.js";

// GET /api/weather/current?city=London
export const getCurrentWeather = async (req, res, next) => {
  try {
    const { city } = req.query;

    if (!city || typeof city !== "string" || !city.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a city name.",
      });
    }

    const weather = await fetchCurrentWeather(city.trim());

    return res.status(200).json({
      success: true,
      message: "Current weather fetched successfully.",
      data: weather,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/weather/forecast?city=London
export const getForecast = async (req, res, next) => {
  try {
    const { city } = req.query;

    if (!city || typeof city !== "string" || !city.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a city name.",
      });
    }

    const forecast = await getFiveDayForecast(city.trim());

    return res.status(200).json({
      success: true,
      message: "Five-day forecast fetched successfully.",
      data: forecast,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/weather/history
export const getWeatherHistory = async (req, res, next) => {
  try {
    const history = await WeatherHistory.find({
      userId: req.userId,
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/weather/history/:id
export const getWeatherHistoryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid weather history ID.",
      });
    }

    const history = await WeatherHistory.findOne({
      _id: id,
      userId: req.userId,
    }).lean();

    if (!history) {
      return res.status(404).json({
        success: false,
        message: "Weather history record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/weather/history
export const saveWeatherHistory = async (req, res, next) => {
  try {
    const {
      city,
      country,
      temperature,
      feelsLike,
      humidity,
      windSpeed,
      rainChance,
      weatherCondition,
      recommendation,
    } = req.body;

    const history = await WeatherHistory.create({
      userId: req.userId,
      city: city.trim(),
      country,
      temperature,
      feelsLike,
      humidity,
      windSpeed,
      rainChance: rainChance ?? null,
      weatherCondition,
      recommendation: recommendation ?? "",
    });

    return res.status(201).json({
      success: true,
      message: "Weather search saved successfully.",
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/weather/history/:id
export const deleteWeatherHistory = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid weather history ID.",
      });
    }

    const history = await WeatherHistory.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!history) {
      return res.status(404).json({
        success: false,
        message: "Weather history record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Weather history deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
