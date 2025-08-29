"use client";
import React, { useState } from "react";

// Utility to map weather codes to emojis
function getWeatherIcon(code: number) {
  switch (code) {
    case 0: return "☀️"; // Clear
    case 1: return "🌤️"; // Mainly clear
    case 2: return "⛅"; // Partly cloudy
    case 3: return "☁️"; // Cloudy
    case 61: return "🌧️"; // Rain
    case 71: return "❄️"; // Snow
    default: return "🌈"; // Unknown
  }
}

export default function HotelList() {
  const [city, setCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [people, setPeople] = useState(1);
  const [hotels, setHotels] = useState([]);
  const [summary, setSummary] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchHotels() {
    setLoading(true);
    setError(null);
    setHotels([]);
    setSummary("");
    setWeather(null);

    try {
      const response = await fetch("http://localhost:8000/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          start_date: startDate,
          end_date: endDate,
          people: Number(people),
        }),
      });
      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setHotels(data.hotels || []);
        setSummary(data.summary || "");
        setWeather(data.weather || null);
      }
    } catch {
      setError("Failed to fetch hotels.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Hotel Search</h1>

      {/* Search Form */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => setPeople(Number(e.target.value))}
          className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={fetchHotels}
          disabled={!city || !startDate || !endDate || Number(people) < 1 || loading}
          className={`px-6 py-2 rounded font-semibold text-white ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* Robot Loader */}
      <div className="relative h-20 mb-6 overflow-hidden">
        <img
          src="/travel_robot.png"
          alt="Loading Robot"
          className={`w-20 h-20 absolute bottom-0 ${loading ? "animate-walk-across" : "left-0"
            }`}
        />
      </div>

      {/* Error */}
      {error && <p className="text-red-600 mb-4">{error}</p>}

      {/* Summary */}
      {summary && (
        <div className="mb-8 p-4 bg-gray-100 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <p>{summary}</p>
        </div>
      )}

      {/* Weather Forecast */}
      {weather && (
        <div className="mb-8 p-2 bg-blue-50 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">
            Weather in {weather.city} ({weather.start_date} → {weather.end_date})
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {weather.forecast.time.map((date, i) => (
              <div
                key={i}
                className="p-2 bg-white rounded shadow flex flex-col items-center text-sm"
              >
                <p className="font-semibold">{date}</p>
                <p className="text-xl">{getWeatherIcon(weather.forecast.weathercode[i])}</p>
                <p>Max: {weather.forecast.temperature_2m_max[i]}°C</p>
                <p>Min: {weather.forecast.temperature_2m_min[i]}°C</p>
                <p>Precip: {weather.forecast.precipitation_sum[i]} mm</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hotel Cards */}
      {hotels.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Hotels in {city} ({startDate} → {endDate}) — {people}{" "}
            {people > 1 ? "people" : "person"}
          </h2>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel, i) => (
              <div
                key={i}
                className="border rounded-lg shadow hover:shadow-lg transition-shadow p-4 flex flex-col justify-between bg-white"
              >
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    <a
                      href={hotel.booking_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {hotel.name}
                    </a>
                  </h3>
                  {hotel.rating && (
                    <p className="text-yellow-500 font-semibold">
                      ⭐ {hotel.rating} ({hotel.review_count} reviews)
                    </p>
                  )}
                  {hotel.description && (
                    <p className="text-gray-700 text-sm mt-2">
                      {hotel.description}
                    </p>
                  )}
                  {hotel.reason_for_selection && (
                    <p className="text-gray-500 text-xs mt-2 italic">
                      {hotel.reason_for_selection}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  {hotel.price_range && (
                    <span className="text-green-600 font-semibold">
                      {hotel.price_range}
                    </span>
                  )}
                  <a
                    href={hotel.booking_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
