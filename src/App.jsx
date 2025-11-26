import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import useWeather from "./hooks/useWeather";

export default function App() {
  const { loading, error, current, forecast, fetchByCity, fetchByCoords } = useWeather();

  useEffect(() => {
    // auto-detect with fallback city
    if (navigator?.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        () => fetchByCity("Chennai")
      );
    } else {
      fetchByCity("Chennai");
    }
  }, []);

  return (
    <div className="min-h-screen pb-12">
      <Navbar />
      <main className="container px-4">
        <SearchBar onSearch={fetchByCity} />

        {loading && <Loader />}
        {error && (
          <div className="mt-6 text-center text-red-400 font-medium">{error}</div>
        )}

        {current && <WeatherCard data={current} />}
        {forecast && <ForecastCard data={forecast} />}
      </main>
    </div>
  );
}
