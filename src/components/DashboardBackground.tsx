import React from "react";

export default function DashboardBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F8F9FA] -z-10 pointer-events-none">
      {/* Premium Minimalist Gradient Accents */}
      {/* Top Center extremely subtle warm/purple glow */}
      <div className="absolute top-[-20%] left-[25%] w-[50%] h-[60%] rounded-full bg-indigo-500/5 blur-[120px]" />
      {/* Top Left soft blue glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[100px]" />
      {/* Bottom Right soft amber/gray warmth */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-500/5 blur-[140px]" />

      {/* Grid Pattern Dots - Very subtle for minimalist aesthetic */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.25]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dotGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#64748b" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotGrid)" />
      </svg>

      {/* Subtle lines or wireframes to elevate the minimal tech feeling */}
      <div className="absolute top-20 left-12 grid grid-cols-4 gap-2.5 opacity-25">
        {[...Array(12)].map((_, i) => (
          <div key={`dot-decor-l-${i}`} className="w-1 h-1 rounded-full bg-slate-400" />
        ))}
      </div>
      
      <div className="absolute top-24 right-16 grid grid-cols-5 gap-2 opacity-25">
        {[...Array(10)].map((_, i) => (
          <div key={`dot-decor-r-${i}`} className="w-1 h-1 rounded-full bg-slate-400" />
        ))}
      </div>

      {/* Elegant minimalist orbits */}
      <svg className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] opacity-[0.12] text-indigo-900" viewBox="0 0 500 500">
        <circle cx="250" cy="250" r="180" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 4" />
        <circle cx="250" cy="250" r="230" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}