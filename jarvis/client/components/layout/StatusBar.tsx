'use client';

import React from 'react';
import { MapPin, Cloud, Wifi, Mic, FileText } from 'lucide-react';

export default function StatusBar() {
  return (
    <footer className="shell-statusbar flex items-center justify-between px-4 bg-jarvis-panel-solid/95 backdrop-blur-md border-t border-jarvis-border text-[10px] select-none">
      {/* Left: Location + Weather + Network */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-jarvis-border bg-jarvis-bg/30">
          <MapPin size={10} className="text-jarvis-green" />
          <span className="text-jarvis-text-secondary font-[family-name:var(--font-heading)] tracking-wider">
            Location
          </span>
          <span className="text-jarvis-text-primary font-medium font-[family-name:var(--font-heading)]">
            Local
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-jarvis-border bg-jarvis-bg/30">
          <Cloud size={10} className="text-jarvis-blue" />
          <span className="text-jarvis-text-secondary font-[family-name:var(--font-heading)] tracking-wider">
            Weather
          </span>
          <span className="text-jarvis-text-primary font-medium font-[family-name:var(--font-heading)]">
            28°C Overcast
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border border-jarvis-border bg-jarvis-bg/30">
          <Wifi size={10} className="text-jarvis-green" />
          <span className="text-jarvis-text-secondary font-[family-name:var(--font-heading)] tracking-wider">
            Network
          </span>
          <span className="text-jarvis-green font-semibold font-[family-name:var(--font-heading)]">
            Excellent
          </span>
        </div>
      </div>

      {/* Center: Animated Dots + TALK TO JARVIS + Animated Dots */}
      <div className="flex items-center gap-3">
        {/* Left dots */}
        <div className="status-dots">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={`l-${i}`} style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>

        {/* Talk Button */}
        <button className="relative flex items-center gap-2 px-6 py-2 rounded-full border border-jarvis-cyan/40 bg-gradient-to-r from-jarvis-cyan/10 via-jarvis-cyan/5 to-jarvis-cyan/10 hover:from-jarvis-cyan/15 hover:to-jarvis-cyan/15 transition-all group animate-breathing">
          <div className="absolute inset-0 rounded-full opacity-50" style={{
            background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.1), transparent)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 3s linear infinite',
          }} />
          <Mic size={12} className="text-jarvis-cyan relative z-10" />
          <span className="text-[11px] font-bold text-jarvis-cyan uppercase tracking-[0.15em] font-[family-name:var(--font-heading)] relative z-10">
            Talk to JARVIS
          </span>
          <span className="text-[9px] text-jarvis-cyan/60 font-[family-name:var(--font-heading)] relative z-10">
            I am listening...
          </span>
        </button>

        {/* Right dots */}
        <div className="status-dots">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={`r-${i}`} style={{ animationDelay: `${(12 - i) * 0.15}s` }} />
          ))}
        </div>
      </div>

      {/* Right: Executive Briefing */}
      <button className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-jarvis-border bg-jarvis-bg/30 hover:border-jarvis-cyan/30 hover:bg-jarvis-cyan/5 transition-all">
        <FileText size={10} className="text-jarvis-cyan" />
        <span className="text-[10px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">
          Executive Briefing
        </span>
      </button>
    </footer>
  );
}
