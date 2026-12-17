import { useState } from "react";
import api from "../../services/api.js";

const displayValue = (value, fallback) =>
  typeof value === "string" && value.trim()
    ? value
    : typeof value === "number"
      ? String(value)
      : fallback;

const isAvailable = (value) =>
  value !== null &&
  value !== undefined &&
  value !== "" &&
  Number.isFinite(Number(value));

const preferences = [
  { key: "style", label: "Style" },
  { key: "activity", label: "Activity" },
  { key: "audience", label: "Audience" },
];

export default function OutfitRecommendation({ recommendation, weather }) {
  const [outfitTitle, setOutfitTitle] = useState("My Weather Outfit");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const data =
    recommendation && typeof recommendation === "object"
      ? recommendation
      : {};
  const userPreferences =
    data.preferences && typeof data.preferences === "object"
      ? data.preferences
      : {};
  const items = Array.isArray(data.recommendations)
    ? data.recommendations.filter(
        (item) => item && typeof item === "object"
      )
    : [];
  const itemNames = items
    .map((item) => item.item)
    .filter((item) => typeof item === "string" && item.trim());

  const handleSave = async (event) => {
    event.preventDefault();
    setSaveMessage("");
    setSaveError("");

    const title = outfitTitle.trim();
    if (!title || itemNames.length === 0) return;

    const payload = {
      title,
      items: itemNames,
      activity: userPreferences.activity || "Casual Outing",
    };

    if (weather && typeof weather === "object") {
      const weatherSnapshot = {};
      if (isAvailable(weather.temperature)) {
        weatherSnapshot.temperature = Number(weather.temperature);
      }
      if (
        typeof weather.weatherCondition === "string" &&
        weather.weatherCondition.trim()
      ) {
        weatherSnapshot.condition = weather.weatherCondition;
      }
      if (isAvailable(weather.humidity)) {
        weatherSnapshot.humidity = Number(weather.humidity);
      }
      if (Object.keys(weatherSnapshot).length > 0) {
        payload.weatherSnapshot = weatherSnapshot;
      }
    }

    setSaving(true);
    try {
      const response = await api.post("/outfits", payload);
      setSaveMessage(
        response.data?.message || "Outfit saved successfully."
      );
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Unable to save outfit. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section aria-labelledby="outfit-recommendation-title">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          PERSONALIZED FOR YOU
        </p>
        <h2
          id="outfit-recommendation-title"
          className="mt-1 text-xl font-semibold text-[#172033]"
        >
          Outfit recommendations
        </h2>
      </div>

      <div className="border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] p-5 md:p-6">
          <p className="text-sm leading-6 text-[#26364D]">
            {displayValue(
              data.summary,
              "Your personalized outfit summary is not available."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 border-b border-[#E2E8F0] sm:grid-cols-3">
          {preferences.map(({ key, label }, index) => (
            <div
              key={key}
              className={`p-4 ${
                index > 0
                  ? "border-t border-[#E2E8F0] sm:border-l sm:border-t-0"
                  : ""
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                {label}
              </p>
              <p className="mt-1 break-words text-sm font-medium capitalize text-[#172033]">
                {displayValue(userPreferences[key], "Not specified")}
              </p>
            </div>
          ))}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-px bg-[#E2E8F0] md:grid-cols-2">
            {items.map((item, index) => (
              <article
                key={`${displayValue(item.category, "item")}-${index}`}
                className="min-w-0 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {displayValue(item.category, "Category not specified")}
                    </p>
                    <h3 className="mt-1 break-words text-base font-semibold text-[#172033]">
                      {displayValue(item.item, "Clothing item not specified")}
                    </h3>
                  </div>
                  <span className="shrink-0 border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#26364D]">
                    Priority: {displayValue(item.priority, "Not specified")}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#64748B]">
                  {displayValue(item.reason, "No reason provided.")}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="p-5 text-sm text-[#64748B]">
            No clothing recommendations are currently available.
          </p>
        )}

        <form
          onSubmit={handleSave}
          className="border-t border-[#E2E8F0] p-5 md:p-6"
        >
          <label
            htmlFor="outfit-title"
            className="mb-2 block text-sm font-medium text-[#26364D]"
          >
            Outfit title
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="outfit-title"
              type="text"
              value={outfitTitle}
              onChange={(event) => {
                setOutfitTitle(event.target.value);
                setSaveMessage("");
                setSaveError("");
              }}
              maxLength={100}
              className="h-11 min-w-0 flex-1 border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#172033] outline-none focus:border-[#2563EB]"
            />
            <button
              type="submit"
              disabled={saving || !outfitTitle.trim() || itemNames.length === 0}
              className="h-11 shrink-0 bg-[#172033] px-5 text-sm font-medium text-white transition-colors hover:bg-[#26364D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Outfit"}
            </button>
          </div>
          {saveMessage && (
            <p className="mt-3 text-sm text-emerald-700" role="status">
              {saveMessage}
            </p>
          )}
          {saveError && (
            <p className="mt-3 text-sm text-red-700" role="alert">
              {saveError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
