import { CloudRain, Droplets } from "lucide-react";

const isAvailable = (value) =>
  value !== null &&
  value !== undefined &&
  value !== "" &&
  Number.isFinite(Number(value));

function ForecastDay({ day }) {
  const iconUrl =
    typeof day.icon === "string" && day.icon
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
  const description =
    typeof day.description === "string" && day.description.trim()
      ? day.description
      : "Conditions unavailable";

  return (
    <article className="min-w-0 border border-[#E2E8F0] bg-white p-4">
      <p className="text-xs font-semibold text-[#64748B]">{formattedDate}</p>

      {iconUrl ? (
        <img
          src={iconUrl}
          alt={description}
          className="my-3 h-14 w-14 object-contain"
          loading="lazy"
        />
      ) : (
        <div className="my-3 flex h-14 w-14 items-center justify-center">
          <CloudRain size={25} className="text-[#64748B]" />
        </div>
      )}

      <p className="min-h-8 break-words text-xs capitalize text-[#64748B]">
        {description}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E2E8F0] pt-3">
        {[
          ["Temp", day.temperature],
          ["Min", day.minTemperature],
          ["Max", day.maxTemperature],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <p className="text-[11px] text-[#64748B]">{label}</p>
            <p className="mt-1 break-words text-sm font-semibold text-[#172033]">
              {isAvailable(value) ? `${Math.round(Number(value))}°` : "—"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
        <Droplets size={14} className="shrink-0 text-[#2563EB]" />
        {isAvailable(day.rainChance)
          ? `${Math.round(Number(day.rainChance))}% rain`
          : "Rain data unavailable"}
      </div>
    </article>
  );
}

export default function ForecastPreview({ forecast, forecastError }) {
  const days = Array.isArray(forecast)
    ? forecast.filter((day) => day && typeof day === "object").slice(0, 5)
    : [];

  return (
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
        <div className="border border-[#E2E8F0] bg-white p-5" role="status">
          <p className="text-sm text-[#64748B]">{forecastError}</p>
        </div>
      ) : days.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-5">
          {days.map((day, index) => (
            <ForecastDay key={day.date || index} day={day} />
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
  );
}
