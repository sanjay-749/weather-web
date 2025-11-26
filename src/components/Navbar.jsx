import React from "react";

export default function Navbar() {
  return (
    <header className="py-4">
      <div className="container px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg glass flex items-center justify-center shadow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white/90">
              <path d="M3 13a9 9 0 1118 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="2" fill="white"/>
            </svg>
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg">Weather Monitor</h1>
            <p className="text-sm text-white/60">Glass UI • Smooth Animations</p>
          </div>
        </div>

        <div className="text-sm text-white/60 hidden md:block">
          <span>Built with React + Tailwind v4</span>
        </div>
      </div>
    </header>
  );
}
