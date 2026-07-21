'use client';

import React from 'react';

export default function AICorePanel() {
  return (
    <div className="hud-panel flex flex-col items-center justify-center h-full relative scan-line-overlay hud-corner-accent">
      {/* Animated Sphere */}
      <div className="relative w-40 h-40 mb-4">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border border-jarvis-cyan/20 animate-rotate-slow" />

        {/* Middle ring */}
        <div
          className="absolute inset-3 rounded-full border border-jarvis-cyan/15"
          style={{ animation: 'rotate-slow 15s linear infinite reverse' }}
        />

        {/* Grid sphere wireframe effect */}
        <div className="absolute inset-5 rounded-full overflow-hidden" style={{ perspective: '200px' }}>
          {/* Horizontal lines */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={`h-${i}`}
              className="absolute left-0 right-0 border-t border-jarvis-cyan/10"
              style={{ top: `${20 + i * 15}%` }}
            />
          ))}
          {/* Vertical arc lines */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={`v-${i}`}
              className="absolute top-0 bottom-0 border-l border-jarvis-cyan/10"
              style={{ left: `${10 + i * 16}%` }}
            />
          ))}
          {/* Center glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-jarvis-cyan/10 animate-glow-pulse flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-jarvis-cyan/20 shadow-[0_0_30px_rgba(0,240,255,0.4)]" />
            </div>
          </div>
        </div>

        {/* Orbiting dot */}
        <div className="absolute inset-0 animate-rotate-slow">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-jarvis-cyan shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-jarvis-cyan font-[family-name:var(--font-display)] tracking-[0.15em] hud-text-glow mb-1">
        JARVIS
      </h2>
      <p className="text-xs text-jarvis-text-secondary font-[family-name:var(--font-heading)] tracking-[0.2em] uppercase mb-1">
        AI Core
      </p>
      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-mono)]">
        v3.0.0
      </p>
    </div>
  );
}
