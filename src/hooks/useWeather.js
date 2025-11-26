import { useState, useCallback } from "react";
import { getWeatherByCity, getWeatherByCoords, get5DayForecast } from "../services/weatherAPI";

export default function useWeather() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);

  const fetchByCity = useCallback(async (city) => {
    setLoading(true); setError(null);
    try {
      const w = await getWeatherByCity(city);
      const f = await get5DayForecast({ city });
      setCurrent(w);
      setForecast(f);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setCurrent(null); setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCoords = useCallback(async (lat, lon) => {
    setLoading(true); setError(null);
    try {
      const w = await getWeatherByCoords(lat, lon);
      const f = await get5DayForecast({ lat, lon });
      setCurrent(w);
      setForecast(f);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setCurrent(null); setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, current, forecast, fetchByCity, fetchByCoords };
}
