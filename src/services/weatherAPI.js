import axios from "axios";

const BASE = "https://api.openweathermap.org/data/2.5";
const KEY = import.meta.env.VITE_WEATHER_API_KEY;

if (!KEY) console.warn("VITE_WEATHER_API_KEY not found in .env");

export const getWeatherByCity = async (city, units = "metric") => {
  const url = `${BASE}/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${KEY}`;
  const res = await axios.get(url);
  return res.data;
};

export const getWeatherByCoords = async (lat, lon, units = "metric") => {
  const url = `${BASE}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${KEY}`;
  const res = await axios.get(url);
  return res.data;
};

export const get5DayForecast = async (params, units = "metric") => {
  let url;
  if (params.city) {
    url = `${BASE}/forecast?q=${encodeURIComponent(params.city)}&units=${units}&appid=${KEY}`;
  } else {
    url = `${BASE}/forecast?lat=${params.lat}&lon=${params.lon}&units=${units}&appid=${KEY}`;
  }
  const res = await axios.get(url);
  return res.data;
};
