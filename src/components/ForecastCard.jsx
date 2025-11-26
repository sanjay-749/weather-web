import React from "react";
import { motion } from "framer-motion";

export default function ForecastCard({ data }) {
  if(!data || !data.list) return null;

  // select one datapoint per day (around same time) by picking index 0,8,16,24,32
  const list = data.list.filter((_, i) => i % 8 === 0).slice(0,5);

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.08}} className="mt-6 px-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {list.map((d, i) => {
          const icon = `https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`;
          const date = new Date(d.dt * 1000).toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});
          return (
            <div key={i} className="glass p-4 rounded-xl text-center border border-white/6">
              <div className="text-sm text-white/60">{date}</div>
              <img src={icon} alt={d.weather[0].description} className="mx-auto w-16 h-16" />
              <div className="text-xl font-semibold">{Math.round(d.main.temp)}°C</div>
              <div className="text-xs text-white/60 capitalize">{d.weather[0].description}</div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
