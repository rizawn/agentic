'use client';

import React from 'react';
import { Mic } from 'lucide-react';

interface GaugeProps {
  label: string;
  value: number;
  color: string;
}

function CircularGauge({ label, value, color }: GaugeProps) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-14 h-14">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
          {/* Background circle */}
          <circle
            cx="28" cy="28" r={radius}
            fill="none"
            stroke="rgba(0, 240, 255, 0.08)"
            strokeWidth="3"
          />
          {/* Value arc */}
          <circle
            cx="28" cy="28" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              filter: `drop-shadow(0 0 4px ${color})`,
              transition: 'stroke-dashoffset 1s ease',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[11px] font-bold text-jarvis-text-primary font-[family-name:var(--font-mono)]">
            {value}%
          </span>
        </div>
      </div>
      <span className="text-[9px] font-semibold text-jarvis-text-muted uppercase font-[family-name:var(--font-heading)] tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function SystemMonitorPanel() {
  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>System Monitor</h3>
      </div>
      <div className="flex-1 p-3 flex flex-col items-center justify-center">
        {/* Mic waveform icon */}
        <div className="w-14 h-14 rounded-full border border-jarvis-cyan/20 bg-jarvis-cyan/5 flex items-center justify-center mb-4 animate-glow-pulse">
          <Mic size={22} className="text-jarvis-cyan" />
        </div>

        {/* Gauges row */}
        <div className="flex items-center justify-center gap-5 w-full">
          <CircularGauge label="CPU" value={15} color="#00F0FF" />
          <CircularGauge label="RAM" value={54} color="#00D4AA" />
          <CircularGauge label="Disk" value={40} color="#1E90FF" />
        </div>
      </div>
    </div>
  );
}
