'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Send, ChevronRight } from 'lucide-react';

interface TerminalInputProps {
  onSend: (command: string) => void;
}

export default function TerminalInput({ onSend }: TerminalInputProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  }, [value, onSend]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-jarvis-border px-4 py-2.5 flex items-center gap-2">
      <ChevronRight size={14} className="text-jarvis-cyan shrink-0" />
      <div className="flex-1 relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command or follow-up instruction..."
          className="w-full bg-transparent border-none outline-none text-[12.5px] font-mono text-jarvis-text-primary placeholder:text-jarvis-text-muted"
        />
        {!value && (
          <span className="absolute left-0 top-0 text-[12.5px] font-mono text-jarvis-cyan animate-terminal-cursor pointer-events-none select-none">▌</span>
        )}
      </div>
      <button
        onClick={handleSubmit}
        disabled={!value.trim()}
        className="p-1.5 rounded-md text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan-dim transition-all disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Send size={14} />
      </button>
    </div>
  );
}
