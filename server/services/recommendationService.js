
/**
 * WeatherWear - Intelligent Dress Recommendation Engine
 *
 * Type: Rule-based recommendation system
 * Temperature unit: Celsius
 * Wind speed unit: metres/second
 */

// --------------------------------------------------
// 1. Temperature-based recommendations
// --------------------------------------------------

const getTemperatureRecommendations = (temperature) => {
  if (temperature > 30) {
    return [
      {
        category: "Topwear",
        item: "Lightweight cotton T-shirt",
        reason: "High temperatures make lightweight, breathable clothing more comfortable.",
        priority: "high",
      },
      {
        category: "Bottomwear",
        item: "Shorts or lightweight trousers",
        reason: "Lightweight bottoms help improve comfort in hot weather.",
        priority: "high",
      },
      {
        category: "Fabric",
        item: "Cotton or linen fabrics",
        reason: "Breathable fabrics are suitable for hot conditions.",
        priority: "high",
      },
    ];
  }

  if (temperature >= 24) {
    return [
      {
        category: "Topwear",
        item: "Light shirt or T-shirt",
        reason: "Light clothing is suitable for warm temperatures.",
        priority: "high",
      },
      {
        category: "Bottomwear",
        item: "Comfortable jeans or chinos",
        reason: "These provide a versatile option for warm weather.",
        priority: "medium",
      },
    ];
  }

  if (temperature >= 18) {
    return [
      {
        category: "Topwear",
        item: "Full-sleeve shirt",
        reason: "Full sleeves provide comfortable coverage in mild weather.",
        priority: "high",
      },
      {
        category: "Bottomwear",
        item: "Comfortable trousers",
        reason: "Suitable for moderate temperatures.",
        priority: "medium",
      },
    ];
  }

  if (temperature >= 10) {
    return [
      {
        category: "Topwear",
        item: "Hoodie or sweatshirt",
        reason: "An extra layer helps maintain warmth in cooler weather.",
        priority: "high",
      },
      {
        category: "Outerwear",
        item: "Lightweight jacket",
        reason: "Provides additional warmth when temperatures are low.",
        priority: "high",
      },
      {
        category: "Bottomwear",
        item: "Full-length trousers",
        reason: "Provides comfortable coverage in cooler conditions.",
        priority: "medium",
      },
    ];
  }

  return [
    {
      category: "Topwear",
      item: "Warm sweater or thermal layer",
      reason: "Insulating layers help retain body heat.",
      priority: "high",
    },
    {
      category: "Outerwear",
      item: "Warm coat",
      reason: "An insulated outer layer is suitable for cold conditions.",
      priority: "high",
    },
    {
      category: "Accessories",
      item: "Warm scarf and gloves",
      reason: "Additional accessories help protect exposed areas from cold.",
      priority: "high",
    },
    {
      category: "Bottomwear",
      item: "Warm full-length trousers",
      reason: "Provides additional coverage in cold weather.",
      priority: "medium",
    },
  ];
};

// --------------------------------------------------
// 2. Humidity-based recommendations
// --------------------------------------------------

const getHumidityRecommendations = (humidity) => {
  if (humidity >= 75) {
    return [
      {
        category: "Fabric",
        item: "Breathable cotton or moisture-wicking fabric",
        reason: "High humidity can make clothing feel uncomfortable. Breathable fabrics can improve comfort.",
        priority: "high",
      },
    ];
  }

  return [];
};

// --------------------------------------------------
// 3. Rain-based recommendations
// --------------------------------------------------

const getRainRecommendations = (rainChance, rainfall) => {
  const recommendations = [];

  if (
    (rainChance !== null && rainChance >= 60) ||
    rainfall > 0
  ) {
    recommendations.push(
      {
        category: "Accessories",
        item: "Umbrella",
        reason: "Rain is expected or currently being recorded.",
        priority: "high",
      },
      {
        category: "Footwear",
        item: "Water-resistant footwear",
        reason: "Helps keep your feet comfortable in wet conditions.",
        priority: "high",
      },
      {
        category: "Outerwear",
        item: "Waterproof rain jacket",
        reason: "Provides protection during rainy weather.",
        priority: "high",
      }
    );
  } else if (rainChance !== null && rainChance >= 30) {
    recommendations.push({
      category: "Accessories",
      item: "Compact umbrella",
      reason: "There is some possibility of precipitation.",
      priority: "medium",
    });
  }

  return recommendations;
};

// --------------------------------------------------
// 4. Wind-based recommendations
// --------------------------------------------------

const getWindRecommendations = (windSpeed) => {
  if (windSpeed >= 8) {
    return [
      {
        category: "Outerwear",
        item: "Wind-resistant jacket",
        reason: "Strong winds can make outdoor conditions feel colder.",
        priority: "high",
      },
    ];
  }

  return [];
};

// --------------------------------------------------
// 5. Sunlight-based recommendations
// --------------------------------------------------

const getSunRecommendations = (weatherCondition, icon) => {
  const recommendations = [];

  const isClear = weatherCondition?.toLowerCase() === "clear";
  const isDaytime = icon?.endsWith("d");

  if (isClear && isDaytime) {
    recommendations.push(
      {
        category: "Accessories",
        item: "Sunglasses",
        reason: "Useful for reducing glare in clear daytime conditions.",
        priority: "medium",
      },
      {
        category: "Accessories",
        item: "Cap or sun hat",
        reason: "Provides shade during sunny outdoor activities.",
        priority: "medium",
      }
    );
  }

  return recommendations;
};

// --------------------------------------------------
// 6. Style-based recommendations
// --------------------------------------------------

const getStyleRecommendations = (style) => {
  const styleOptions = {
    Casual: [
      {
        category: "Style",
        item: "Casual everyday outfit",
        reason: "Matches your casual clothing preference.",
        priority: "medium",
      },
    ],

    Formal: [
      {
        category: "Style",
        item: "Formal shirt with tailored trousers",
        reason: "Matches your formal clothing preference.",
        priority: "medium",
      },
    ],

    Sporty: [
      {
        category: "Style",
        item: "Athletic T-shirt with joggers",
        reason: "Matches your sporty clothing preference.",
        priority: "medium",
      },
    ],

    Traditional: [
      {
        category: "Style",
        item: "Traditional outfit appropriate for the weather",
        reason: "Matches your traditional clothing preference.",
        priority: "medium",
      },
    ],

    Minimal: [
      {
        category: "Style",
        item: "Simple, versatile outfit",
        reason: "Matches your minimalist clothing preference.",
        priority: "medium",
      },
    ],
  };

  return styleOptions[style] || [];
};

// --------------------------------------------------
// 7. Activity-based recommendations
// --------------------------------------------------

const getActivityRecommendations = (activity) => {
  const activityOptions = {
    Office: [
      {
        category: "Activity",
        item: "Comfortable office-appropriate clothing",
        reason: "Suitable for a professional workplace environment.",
        priority: "medium",
      },
    ],

    College: [
      {
        category: "Activity",
        item: "Comfortable everyday college outfit",
        reason: "Suitable for daily campus activities.",
        priority: "medium",
      },
    ],

    "Casual Outing": [
      {
        category: "Activity",
        item: "Comfortable outing outfit",
        reason: "Suitable for relaxed outdoor activities.",
        priority: "medium",
      },
    ],

    Exercise: [
      {
        category: "Activity",
        item: "Breathable sportswear",
        reason: "Designed to support movement and physical activity.",
        priority: "high",
      },
      {
        category: "Footwear",
        item: "Sports shoes",
        reason: "Provides suitable support for exercise.",
        priority: "high",
      },
    ],

    Travel: [
      {
        category: "Activity",
        item: "Comfortable travel clothing",
        reason: "Suitable for extended movement and travelling.",
        priority: "medium",
      },
    ],
  };

  return activityOptions[activity] || [];
};

// --------------------------------------------------
// 8. Main recommendation engine
// --------------------------------------------------

export const generateRecommendations = (
  weather,
  preferences = {}
) => {
  if (!weather || typeof weather !== "object") {
    throw new Error("Valid weather information is required.");
  }

  const {
    temperature,
    feelsLike,
    humidity,
    windSpeed,
    rainChance,
    rainfall = 0,
    weatherCondition,
    icon,
  } = weather;

  // Validate required weather values
  if (
    !Number.isFinite(temperature) ||
    !Number.isFinite(humidity) ||
    !Number.isFinite(windSpeed)
  ) {
    throw new Error("Invalid weather data supplied.");
  }

  if (humidity < 0 || humidity > 100 || windSpeed < 0) {
    throw new Error("Weather values are outside valid ranges.");
  }

  if (
    rainChance !== null &&
    rainChance !== undefined &&
    (!Number.isFinite(rainChance) ||
      rainChance < 0 ||
      rainChance > 100)
  ) {
    throw new Error("Rain probability must be between 0 and 100.");
  }

  const {
    style = "Casual",
    activity = "Casual Outing",
    audience = "Unisex",
  } = preferences;

  const effectiveTemperature = Number.isFinite(feelsLike)
    ? feelsLike
    : temperature;

  // Combine all recommendation rules
  const recommendations = [
    ...getTemperatureRecommendations(effectiveTemperature),
    ...getHumidityRecommendations(humidity),
    ...getRainRecommendations(rainChance, rainfall),
    ...getWindRecommendations(windSpeed),
    ...getSunRecommendations(weatherCondition, icon),
    ...getStyleRecommendations(style),
    ...getActivityRecommendations(activity),
  ];

  return {
    summary: `Weather-based outfit recommendations for ${temperature}°C conditions.`,

    weatherAnalysis: {
      temperature,
      feelsLike: effectiveTemperature,
      humidity,
      windSpeed,
      rainChance: rainChance ?? null,
      weatherCondition,
    },

    preferences: {
      style,
      activity,
      audience,
    },

    recommendations,

    totalRecommendations: recommendations.length,

    generatedAt: new Date(),
  };
};
