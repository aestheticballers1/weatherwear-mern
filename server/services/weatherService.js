
import axios from "axios";

const getApiKey = () => {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    const error = new Error(
      "WEATHER_API_KEY is missing. Check server/.env and dotenv configuration."
    );

    error.statusCode = 500;
    throw error;
  }

  return apiKey;
};

const BASE_URL = "https://api.openweathermap.org";
const REQUEST_TIMEOUT = 10000;

// // Check API key configuration
// const checkApiKey = () => {
//   if (!API_KEY) {
//     throw new Error("OpenWeather API key is not configured.");
//   }
// };

// Convert API errors into application-friendly errors

const handleWeatherError = (error) => {
  // Preserve errors already classified by our application
  if (error.statusCode) {
    throw error;
  }

  // Log safe diagnostic information.
  // Never log the Axios request URL or config because they
  // may contain the OpenWeather API key.
  console.error("Weather service diagnostic:", {
    message: error.message,
    code: error.code,
    causeCode: error.cause?.code,
    httpStatus: error.response?.status,
    responseMessage: error.response?.data?.message,
  });

  if (error.response) {
    const status = error.response.status;

    if (status === 401 || status === 403) {
      const err = new Error(
        "OpenWeather authentication or subscription access failed."
      );
      err.statusCode = 502;
      throw err;
    }

    if (status === 404) {
      const err = new Error(
        "City or weather information not found."
      );
      err.statusCode = 404;
      throw err;
    }

    if (status === 429) {
      const err = new Error(
        "OpenWeather request limit reached. Try again later."
      );
      err.statusCode = 503;
      throw err;
    }

    const err = new Error(
      "OpenWeather service returned an error."
    );
    err.statusCode = 502;
    throw err;
  }

  const code = error.code || error.cause?.code;

  if (
    code === "ECONNABORTED" ||
    code === "ETIMEDOUT"
  ) {
    const err = new Error("Weather API request timed out.");
    err.statusCode = 504;
    throw err;
  }

  if (
    code === "ENOTFOUND" ||
    code === "EAI_AGAIN"
  ) {
    const err = new Error(
      "Unable to resolve OpenWeather hostname. Check DNS and internet connectivity."
    );
    err.statusCode = 503;
    throw err;
  }

  if (
    code === "ECONNREFUSED" ||
    code === "ECONNRESET"
  ) {
    const err = new Error(
      "Connection to OpenWeather was refused or interrupted."
    );
    err.statusCode = 503;
    throw err;
  }

  if (!error.response && error.request) {
    const err = new Error(
      "No response received from OpenWeather. Check network, firewall or proxy settings."
    );
    err.statusCode = 503;
    throw err;
  }

  const err = new Error(
    "Unexpected weather service error. Check backend diagnostics."
  );
  err.statusCode = 500;
  throw err;
};


// Find city coordinates using OpenWeather Geocoding API
const getCityCoordinates = async (city) => {
  getApiKey();

  if (!city || typeof city !== "string" || !city.trim()) {
    const err = new Error("Please provide a valid city name.");
    err.statusCode = 400;
    throw err;
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/geo/1.0/direct`,
      {
        params: {
            q: city.trim(),
            limit: 1,
            appid: getApiKey(),
            },
        timeout: REQUEST_TIMEOUT,
      }
    );

    if (!response.data || response.data.length === 0) {
      const err = new Error("City not found. Please check the city name.");
      err.statusCode = 404;
      throw err;
    }

    const location = response.data[0];

    return {
      city: location.name,
      country: location.country,
      state: location.state || null,
      latitude: location.lat,
      longitude: location.lon,
    };
  } catch (error) {
    handleWeatherError(error);
  }
};

// Fetch current weather
export const getCurrentWeather = async (city) => {
  try {
    const location = await getCityCoordinates(city);

    const response = await axios.get(
      `${BASE_URL}/data/2.5/weather`,
      {
        params: {
            lat: location.latitude,
            lon: location.longitude,
            appid: getApiKey(),
            units: "metric",
            },
        timeout: REQUEST_TIMEOUT,
      }
    );

    const data = response.data;

    return {
      city: location.city,
      country: location.country,

      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      minTemperature: data.main.temp_min,
      maxTemperature: data.main.temp_max,

      humidity: data.main.humidity,
      windSpeed: data.wind.speed,

      weatherCondition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,

      // Current weather does not provide precipitation probability.
      rainChance: null,
      rainfall: data.rain?.["1h"] ?? 0,

      coordinates: {
        latitude: location.latitude,
        longitude: location.longitude,
      },

      updatedAt: new Date(data.dt * 1000),
    };
  } catch (error) {
    handleWeatherError(error);
  }
};

// Convert forecast timestamp into the city's local date
const getLocalDate = (timestamp, timezoneOffset) => {
  const localDate = new Date(
    (timestamp + timezoneOffset) * 1000
  );

  return localDate.toISOString().slice(0, 10);
};

// Fetch and aggregate five-day forecast
export const getFiveDayForecast = async (city) => {
  try {
    const location = await getCityCoordinates(city);

    const response = await axios.get(
      `${BASE_URL}/data/2.5/forecast`,
      {
        params: {
            lat: location.latitude,
            lon: location.longitude,
            appid: getApiKey(),
            units: "metric",
            },
        timeout: REQUEST_TIMEOUT,
      }
    );

    const data = response.data;
    const timezoneOffset = data.city.timezone;

    // Group three-hour forecast entries by local calendar date
    const groupedForecasts = {};

    data.list.forEach((entry) => {
      const date = getLocalDate(entry.dt, timezoneOffset);

      if (!groupedForecasts[date]) {
        groupedForecasts[date] = [];
      }

      groupedForecasts[date].push(entry);
    });

    const dailyForecasts = Object.entries(groupedForecasts)
      .slice(0, 5)
      .map(([date, entries]) => {
        // Choose the entry closest to noon as the day's representative
        const representative = entries.reduce((closest, current) => {
          const getHour = (entry) =>
            new Date(
              (entry.dt + timezoneOffset) * 1000
            ).getUTCHours();

          return Math.abs(getHour(current) - 12) <
            Math.abs(getHour(closest) - 12)
            ? current
            : closest;
        });

        const temperatures = entries.map(
          (entry) => entry.main.temp
        );

        const averageHumidity =
          entries.reduce(
            (total, entry) => total + entry.main.humidity,
            0
          ) / entries.length;

        const maxRainChance = Math.max(
          ...entries.map((entry) => entry.pop ?? 0)
        );

        return {
          date,

          temperature: representative.main.temp,
          minTemperature: Math.min(...temperatures),
          maxTemperature: Math.max(...temperatures),

          feelsLike: representative.main.feels_like,
          humidity: Math.round(averageHumidity),
          windSpeed: representative.wind.speed,

          weatherCondition: representative.weather[0].main,
          description: representative.weather[0].description,
          icon: representative.weather[0].icon,

          rainChance: Math.round(maxRainChance * 100),
        };
      });

    return {
      city: location.city,
      country: location.country,
      forecasts: dailyForecasts,
    };
  } catch (error) {
    handleWeatherError(error);
  }
};
