
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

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
    <div className="border border-[#E2E8F0] bg-white p-5 md:p-6">
      <div className="flex items-center gap-3">
        <Icon
          size={19}
          strokeWidth={1.8}
          className="shrink-0 text-[#2563EB]"
        />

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

function ForecastDay({ day }) {
  const iconUrl = day.icon
    ? `https://openweathermap.org/img/wn/${day.icon}@2x.png`
    : null;

  const date = day.date
    ? new Date(`${String(day.date).slice(0, 10)}T12:00:00`)
    : null;

  const formattedDate =
    date && !Number.isNaN(date.getTime())
      ? new Intl.DateTimeFormat("en", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }).format(date)
      : "Date unavailable";

  const hasRainChance = isAvailable(day.rainChance);

  return (
    <article className="border border-[#E2E8F0] bg-white p-4">
      <p className="text-xs font-semibold text-[#64748B]">
        {formattedDate}
      </p>

      {iconUrl ? (
        <img
          src={iconUrl}
          alt={day.description || "Forecast weather"}
          className="my-3 h-14 w-14 object-contain"
          loading="lazy"
        />
      ) : (
        <div className="my-3 flex h-14 w-14 items-center justify-center">
          <CloudRain
            size={25}
            className="text-[#64748B]"
          />
        </div>
      )}

      <p className="min-h-8 text-xs capitalize text-[#64748B]">
        {day.description || "Conditions unavailable"}
      </p>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-xl font-semibold text-[#172033]">
          {isAvailable(day.maxTemperature)
            ? `${Math.round(Number(day.maxTemperature))}Â°`
            : "â€”"}
        </span>

        <span className="text-sm text-[#64748B]">
          {isAvailable(day.minTemperature)
            ? `${Math.round(Number(day.minTemperature))}Â°`
            : "â€”"}
        </span>
      </div>

      <div className="mt-4 border-t border-[#E2E8F0] pt-3">
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <Droplets size={14} className="text-[#2563EB]" />

          {hasRainChance
            ? `${Math.round(Number(day.rainChance))}% rain`
            : "Rain data unavailable"}
        </div>
      </div>
    </article>
  );
}


export default function Dashboard() {
  const { user } = useAuth();

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [forecast, setForecast] = useState([]);
const [forecastError, setForecastError] = useState("");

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
  setForecastError("");

  try {
    // Fetch current weather and forecast concurrently.
    const [recommendationResponse, forecastResponse] =
      await Promise.allSettled([
        api.get("/recommendations", {
          params: { city: searchCity },
        }),

        api.get("/weather/forecast", {
          params: { city: searchCity },
        }),
      ]);

    // Current weather and recommendations are essential.
    if (recommendationResponse.status === "rejected") {
      throw recommendationResponse.reason;
    }

    const result = recommendationResponse.value.data.data;

    setWeather(result.weather);
    setRecommendation(result.recommendation);
    setCity(result.weather.city);

    // Forecast is optional and should fail independently.
    if (forecastResponse.status === "fulfilled") {
      const forecastData = forecastResponse.value.data.data;

      setForecast(forecastData.forecasts || []);
    } else {
      setForecast([]);

      setForecastError(
        "Five-day forecast is temporarily unavailable."
      );
    }

  } catch (err) {
    setWeather(null);
    setRecommendation(null);
    setForecast([]);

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
    <main className="min-h-screen bg-[#F8FAFC] p-4 sm:p-5 md:p-8">

      {/* Dashboard Header */}
      <section className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64748B]">
          WEATHER INTELLIGENCE / PERSONAL STYLE
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#172033] md:text-4xl">
          Good day, {user?.name?.split(" ")[0] || "there"}.
        </h1>

        <p className="mt-2 text-sm text-[#64748B]">
          Understand today's weather and dress accordingly.
        </p>
      </section>

      {/* City Search */}
      <section className="mb-8 border border-[#E2E8F0] bg-white p-4 md:p-5">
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
          <div className="border border-[#E2E8F0] bg-white">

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
                      ? `${Math.round(Number(weather.temperature))}Â°`
                      : "â€”"}

                    <span className="text-2xl">C</span>
                  </p>

                  <p className="mt-2 text-sm capitalize text-[#64748B]">
                    {weather.description || "Weather description unavailable"}
                  </p>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#64748B]">
                    <Thermometer size={14} />

                    Feels like{" "}
                    {isAvailable(weather.feelsLike)
                      ? `${Math.round(Number(weather.feelsLike))}Â°C`
                      : "â€”"}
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
                        ? `${Math.round(Number(weather.minTemperature))}Â°C`
                        : "â€”"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#64748B]">
                      Maximum
                    </p>

                    <p className="mt-1 text-2xl font-semibold text-[#172033]">
                      {isAvailable(weather.maxTemperature)
                        ? `${Math.round(Number(weather.maxTemperature))}Â°C`
                        : "â€”"}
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
                    : "â€”"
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
                    : "â€”"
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
                    : "â€”"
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
                    : "â€”"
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
                    {/* Five-Day Forecast */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                UPCOMING WEATHER
              </p>

              <h2 className="mt-1 text-xl font-semibold text-[#172033]">
                Five-day forecast
              </h2>

              <p className="mt-1 text-sm text-[#64748B]">
                A daily overview of upcoming weather conditions.
              </p>
            </div>

            {forecastError ? (
              <div className="border border-[#E2E8F0] bg-white p-5">
                <p className="text-sm text-[#64748B]">
                  {forecastError}
                </p>
              </div>
            ) : forecast.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                {forecast.slice(0, 5).map((day, index) => (
                  <ForecastDay
                    key={day.date || index}
                    day={day}
                  />
                ))}
              </div>
            ) : (
              <div className="border border-[#E2E8F0] bg-white p-5">
                <p className="text-sm text-[#64748B]">
                  No forecast information is currently available.
                </p>
              </div>
            )}
          </section>


        </section>
      )}
    </main>
  );
}
