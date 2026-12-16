
import mongoose from "mongoose";

const weatherHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    country: {
      type: String,
      trim: true
    },

    temperature: {
      type: Number,
      required: true
    },

    feelsLike: {
      type: Number
    },

    humidity: {
      type: Number,
      min: 0,
      max: 100
    },

    windSpeed: {
      type: Number,
      min: 0
    },

    rainChance: {
      type: Number,
      min: 0,
      max: 100
    },

    weatherCondition: {
      type: String,
      required: true
    },

    recommendation: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const WeatherHistory = mongoose.model(
  "WeatherHistory",
  weatherHistorySchema
);

export default WeatherHistory;
