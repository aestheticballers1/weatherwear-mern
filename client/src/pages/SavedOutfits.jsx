
import { useEffect, useState } from "react";
import { Bookmark, Trash2, RefreshCw } from "lucide-react";
import api from "../services/api.js";

export default function SavedOutfits() {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const loadOutfits = async () => {
      try {
        const response = await api.get("/outfits");

        if (isActive) {
          setOutfits(response.data?.data || []);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.response?.data?.message ||
              "Unable to retrieve saved outfits."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadOutfits();

    return () => {
      isActive = false;
    };
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this outfit?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/outfits/${id}`);

      setOutfits((previous) =>
        previous.filter((outfit) => outfit._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete outfit."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-5 md:p-8">

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          YOUR COLLECTION
        </p>

        <h1 className="mt-2 text-2xl font-semibold text-[#172033]">
          Saved Outfits
        </h1>

        <p className="mt-2 text-sm text-[#64748B]">
          View and manage your personalized weather-based outfits.
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-3 border border-[#E2E8F0] bg-white py-16">
          <RefreshCw className="animate-spin text-[#2563EB]" size={20} />
          <p className="text-sm text-[#64748B]">
            Loading your saved outfits...
          </p>
        </div>
      )}

      {error && (
        <p className="mb-5 border-l-2 border-red-500 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && outfits.length === 0 && (
        <div className="border border-[#E2E8F0] bg-white px-6 py-16 text-center">
          <Bookmark
            size={38}
            strokeWidth={1.4}
            className="mx-auto mb-4 text-[#64748B]"
          />

          <h2 className="text-lg font-semibold text-[#172033]">
            No saved outfits yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748B]">
            Generate personalized outfit recommendations
            on your dashboard and save your favourite outfits here.
          </p>
        </div>
      )}

      {!loading && outfits.length > 0 && (
        <>
          <p className="mb-5 text-sm text-[#64748B]">
            {outfits.length} saved{" "}
            {outfits.length === 1 ? "outfit" : "outfits"}
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {outfits.map((outfit) => (
              <article
                key={outfit._id}
                className="border border-[#E2E8F0] bg-white"
              >
                <div className="flex items-start justify-between border-b border-[#E2E8F0] p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      SAVED OUTFIT
                    </p>

                    <h2 className="mt-2 break-words text-lg font-semibold text-[#172033]">
                      {outfit.title}
                    </h2>
                  </div>

                  <Bookmark
                    size={19}
                    className="shrink-0 text-[#2563EB]"
                  />
                </div>

                <div className="space-y-4 p-5">

                  {outfit.weatherSnapshot && (
                    <div className="bg-[#F8FAFC] p-3">
                      <p className="text-xs font-semibold text-[#64748B]">
                        WEATHER CONDITIONS
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#172033]">
                        {outfit.weatherSnapshot.temperature != null
                          ? `${Math.round(outfit.weatherSnapshot.temperature)}°C`
                          : "Temperature unavailable"}

                        {outfit.weatherSnapshot.condition
                          ? ` · ${outfit.weatherSnapshot.condition}`
                          : ""}
                      </p>

                      {outfit.weatherSnapshot.humidity != null && (
                        <p className="mt-1 text-xs text-[#64748B]">
                          Humidity: {outfit.weatherSnapshot.humidity}%
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      OUTFIT ITEMS
                    </p>

                    <ul className="space-y-2">
                      {outfit.items.map((item, index) => (
                        <li
                          key={`${index}-${item}`}
                          className="flex items-start gap-2 text-sm text-[#26364D]"
                        >
                          <span className="mt-1 text-[#2563EB]">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#E2E8F0] pt-4">
                    <p className="text-xs text-[#64748B]">
                      Activity: {outfit.activity || "Casual Outing"}
                    </p>

                    <p className="mt-1 text-xs text-[#64748B]">
                      Saved:{" "}
                      {new Date(outfit.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(outfit._id)}
                    className="flex h-10 w-full items-center justify-center gap-2 border border-red-200 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Delete Outfit
                  </button>

                </div>
              </article>
            ))}
          </div>
        </>
      )}

    </main>
  );
}
