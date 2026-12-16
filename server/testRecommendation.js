
import { generateRecommendations } from "./services/recommendationService.js";

// Test scenario 1: Hot and rainy weather
const hotWeather = {
  temperature: 20,
  feelsLike: 19,
  humidity: 80,
  windSpeed: 3,
  rainChance: 90,
  rainfall: 0,
  weatherCondition: "Rain",
  icon: "10d",
};

const userPreferences = {
  style: "Casual",
  activity: "College",
  audience: "Unisex",
};

console.log("\n--- WEATHERWEAR RECOMMENDATION TEST ---");

const result = generateRecommendations(
  hotWeather,
  userPreferences
);

console.log(JSON.stringify(result, null, 2));

console.log("\nTotal recommendations:", result.totalRecommendations);
