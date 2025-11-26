import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");

  function submit(e){
    e.preventDefault();
    if(!q.trim()) return;
    onSearch(q.trim());
    setQ("");
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full max-w-2xl mx-auto mt-6 px-4"
    >
      <div className="flex gap-3">
        <input
          className="flex-1 px-4 py-3 rounded-2xl glass border border-white/6 placeholder:text-white/40 focus:outline-none shadow"
          placeholder="Search city (e.g. London, Tokyo)"
          value={q}
          onChange={(e)=>setQ(e.target.value)}
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg"
        >
          Search
        </button>
      </div>
    </motion.form>
  );
}
