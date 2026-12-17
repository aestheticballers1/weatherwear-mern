
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import OutfitRecommendation from "../components/recommendations/OutfitRecommendation";

import {
  Search,
  MapPin,
  Thermometer,
  Droplets,
  Wind,
  CloudRain,
  RefreshCw,
} from "lucide-react";

// Check whether a weather value is actually available.
const isAvailable = (value) =>
  value !== null &&
  value !== undefined &&
  value !== "" &&
  Number.isFinite(Number(value));

// Provide a simple interpretation of humidity.
const getHumidityDescription = (humidity) => {
  if (!isAvailable(humidity)) return "Unavailable";

  const value = Number(humidity);

  if (value < 30) return "Low moisture";
  if (value <= 60) return "Moderate moisture";

  return "High moisture";
};

// Provide a simple interpretation of wind speed.
const getWindDescription = (windSpeed) => {
  if (!isAvailable(windSpeed)) return "Unavailable";

  const value = Number(windSpeed);

  if (value < 2) return "Calm conditions";
  if (value < 5) return "Light breeze";
  if (value < 10) return "Moderate winds";

  return "Strong winds";
};

// Reusable weather statistics component.

function WeatherStat({ icon: Icon, label, value, unit, description }) {
  return (
    <div className="group border border-[#E2E8F0]/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md md:p-6">

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center bg-blue-50 transition-colors group-hover:bg-blue-100">
          <Icon
            size={19}
            strokeWidth={1.8}
            className="text-[#2563EB]"
          />
        </div>

        <p className="text-sm font-medium text-[#64748B]">
          {label}
        </p>
      </div>

      <p className="mt-5 text-3xl font-semibold tracking-tight text-[#172033]">
        {value}

        {unit && (
          <span className="ml-1 text-sm font-normal text-[#64748B]">
            {unit}
          </span>
        )}
      </p>

      {description && (
        <p className="mt-2 text-xs text-[#64748B]">
          {description}
        </p>
      )}
    </div>
  );
}





export default function Dashboard() {
  const { user } = useAuth();

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



const handleSearch = async (e) => {
  e.preventDefault();

  const searchCity = city.trim();

  if (!searchCity) {
    setError("Please enter a city name.");
    return;
  }

  setLoading(true);
  setError("");

  try {
    const response = await api.get("/recommendations", {
      params: { city: searchCity },
    });

    const result = response.data.data;
    const weatherData = result.weather;

    setWeather(weatherData);
    setRecommendation(result.recommendation);
    setCity(weatherData.city);

    // Save the weather search to MongoDB
    try {
      await api.post("/weather/history", {
        city: weatherData.city,
        country: weatherData.country,
        temperature: weatherData.temperature,
        feelsLike: weatherData.feelsLike,
        humidity: weatherData.humidity,
        windSpeed: weatherData.windSpeed,
        rainChance: weatherData.rainChance,
        weatherCondition: weatherData.weatherCondition,
        recommendation: result.recommendation.recommendations.map(
          (item) => item.item
        ),
      });
    } catch (historyError) {
      console.error(
        "Unable to save weather history:",
        historyError.response?.data || historyError.message
      );
    }

  } catch (err) {
    setWeather(null);
    setRecommendation(null);

    setError(
      err.response?.data?.message ||
      "Unable to retrieve weather information. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  const weatherIcon = weather?.icon
    ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png`
    : null;

  const humidityAvailable = isAvailable(weather?.humidity);
  const windAvailable = isAvailable(weather?.windSpeed);
  const rainfallAvailable = isAvailable(weather?.rainfall);
  const rainChanceAvailable = isAvailable(weather?.rainChance);

  return (
    <main className="relative min-h-screen p-4 sm:p-5 md:p-8">

    <div className="relative z-10">

      {/* Dashboard Header */}
<section className="mb-8 flex items-center justify-between">
  <div>
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64748B]">
      WEATHER INTELLIGENCE / PERSONAL STYLE
    </p>

    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#172033] md:text-4xl">
      Good day, {user?.name?.split(" ")[0] || "there"}.
    </h1>

    <p className="mt-2 text-sm text-[#64748B]">
      Understand today's weather and dress accordingly.
    </p>
  </div>
</section>

      {/* City Search */}
      <section className="mb-8 border border-[#E2E8F0]/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm md:p-5">
        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
            />

            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter a city name..."
              maxLength={100}
              disabled={loading}
              aria-label="Search city"
              className="h-12 w-full border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 text-sm text-[#172033] outline-none transition-colors focus:border-[#2563EB] disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 items-center justify-center gap-2 bg-[#172033] px-7 text-sm font-medium text-white transition-colors hover:bg-[#26364D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search size={16} />
                Search Weather
              </>
            )}
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-3 border-l-2 border-red-500 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}
      </section>

      {/* Empty State */}
      {!weather && !loading && (
        <section className="border border-[#E2E8F0] bg-white px-6 py-16 text-center">
          <CloudRain
            size={36}
            strokeWidth={1.4}
            className="mx-auto mb-4 text-[#64748B]"
          />

          <h2 className="text-lg font-semibold text-[#172033]">
            Your weather overview
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748B]">
            Search for a city to discover its current weather conditions
            and personalized clothing recommendations.
          </p>
        </section>
      )}

      {/* Loading State */}
      {loading && !weather && (
        <div className="border border-[#E2E8F0] bg-white py-16 text-center">
          <RefreshCw
            size={25}
            className="mx-auto animate-spin text-[#2563EB]"
          />

          <p className="mt-4 text-sm text-[#64748B]">
            Retrieving weather information...
          </p>
        </div>
      )}

      {weather && (
        <section className="space-y-6">

          {/* Current Weather */}
          <div className="border border-[#E2E8F0]/80 bg-white/90 shadow-sm backdrop-blur-sm">

            <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  CURRENT CONDITIONS
                </p>

                <h2 className="mt-1 text-lg font-semibold text-[#172033]">
                  {weather.city}, {weather.country}
                </h2>
              </div>

              <p className="text-xs text-[#64748B]">
                Live weather information
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-8">

              {/* Temperature Overview */}
              <div className="flex items-center gap-4 sm:gap-5">
                {weatherIcon && (
                  <img
                    src={weatherIcon}
                    alt={weather.description || "Current weather"}
                    className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
                  />
                )}

                <div>
                  <p className="text-5xl font-semibold tracking-tight text-[#172033]">
                    {isAvailable(weather.temperature)
                      ? `${Math.round(Number(weather.temperature))}°`
                      : "-"}

                    <span className="text-2xl">C</span>
                  </p>

                  <p className="mt-2 text-sm capitalize text-[#64748B]">
                    {weather.description || "Weather description unavailable"}
                  </p>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#64748B]">
                    <Thermometer size={14} />

                    Feels like{" "}
                    {isAvailable(weather.feelsLike)
                      ? `${Math.round(Number(weather.feelsLike))}°C`
                      : "-"}
                  </p>
                </div>
              </div>

              {/* Temperature Range */}
              <div className="flex flex-col justify-center border-t border-[#E2E8F0] pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  TEMPERATURE RANGE
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#64748B]">
                      Minimum
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-[#172033]">
                      {isAvailable(weather.minTemperature)
                        ? `${Math.round(Number(weather.minTemperature))}°C`
                        : "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#64748B]">
                      Maximum
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-[#172033]">
                      {isAvailable(weather.maxTemperature)
                        ? `${Math.round(Number(weather.maxTemperature))}°C`
                        : "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Statistics */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                WEATHER DETAILS
              </p>

              <h2 className="mt-1 text-xl font-semibold text-[#172033]">
                Atmospheric conditions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

              <WeatherStat
                icon={Droplets}
                label="Humidity"
                value={
                  humidityAvailable
                    ? Math.round(Number(weather.humidity))
                    : "-"
                }
                unit={humidityAvailable ? "%" : ""}
                description={getHumidityDescription(weather.humidity)}
              />

              <WeatherStat
                icon={Wind}
                label="Wind Speed"
                value={
                  windAvailable
                    ? Number(weather.windSpeed).toFixed(1)
                    : "-"
                }
                unit={windAvailable ? "m/s" : ""}
                description={getWindDescription(weather.windSpeed)}
              />

              <WeatherStat
                icon={CloudRain}
                label="Rainfall"
                value={
                  rainfallAvailable
                    ? Number(weather.rainfall).toFixed(1)
                    : "-"
                }
                unit={rainfallAvailable ? "mm" : ""}
                description={
                  rainfallAvailable
                    ? "During the last hour"
                    : "Rainfall data unavailable"
                }
              />

              <WeatherStat
                icon={CloudRain}
                label="Rain Probability"
                value={
                  rainChanceAvailable
                    ? Math.round(Number(weather.rainChance))
                    : "-"
                }
                unit={rainChanceAvailable ? "%" : ""}
                description={
                  rainChanceAvailable
                    ? "Probability of precipitation"
                    : "Not available in current weather data"
                }
              />

            </div>
          </section>
                    

                   <OutfitRecommendation
            recommendation={recommendation}
            weather={weather}
          />

        </section>
      )}
    </div>
  </main>
  );
}
