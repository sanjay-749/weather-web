import React from "react";
import { motion } from "framer-motion";

function degToCompass(num){
  const val = Math.floor((num/22.5)+0.5);
  const arr = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  return arr[(val % 16)];
}

export default function WeatherCard({ data }) {
  if(!data) return null;
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  return (
    <motion.div
      initial={{ opacity:0, scale:0.98 }}
      animate={{ opacity:1, scale:1 }}
      transition={{ duration:0.5 }}
      className="mt-6 mx-auto w-full max-w-3xl glass rounded-2xl p-6 shadow-lg border border-white/6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={icon} alt={data.weather[0].description} className="w-28 h-28" />
          <div>
            <h2 className="text-3xl font-semibold">{data.name}, {data.sys?.country}</h2>
            <p className="text-white/70 capitalize">{data.weather[0].description}</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-5xl font-bold">{Math.round(data.main.temp)}°C</div>

          <div className="grid grid-cols-1 gap-2 text-sm text-white/70">
            <div>Feels: <span className="text-white ml-1">{Math.round(data.main.feels_like)}°C</span></div>
            <div>Humidity: <span className="text-white ml-1">{data.main.humidity}%</span></div>
            <div>Wind: <span className="text-white ml-1">{data.wind.speed} m/s ({degToCompass(data.wind.deg)})</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
