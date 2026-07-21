'use client';

import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import type { CreateTaskRequest } from '@/lib/types';

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: CreateTaskRequest) => void;
}

export default function NewTaskModal({ isOpen, onClose, onSubmit }: NewTaskModalProps) {
  const [form, setForm] = useState<CreateTaskRequest>({
    title: '',
    description: '',
    agentId: 'claude-code',
    priority: 'medium',
    memoryMode: 'obsidian-graphiti',
    permissionMode: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
    setForm({
      title: '',
      description: '',
      agentId: 'claude-code',
      priority: 'medium',
      memoryMode: 'obsidian-graphiti',
      permissionMode: 'ask-before-write',
      workspacePath: 'D:\\AI-Orchestrator',
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="flex items-center justify-between px-6 py-4 border-b border-jarvis-border">
          <div className="flex items-center gap-2">
            <Plus size={16} className="text-jarvis-cyan" />
            <h2 className="text-sm font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">New Task</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan/[0.05] transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="form-label">Task Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Build authentication module"
              className="form-input"
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="form-label">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Detailed instructions for the agent..."
              className="form-input"
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Agent + Priority row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Agent</label>
              <select
                value={form.agentId}
                onChange={(e) => setForm({ ...form, agentId: e.target.value as 'claude-code' | 'codex' | 'auto' })}
                className="form-select"
              >
                <option value="claude-code">Claude Code</option>
                <option value="codex">Codex</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            <div>
              <label className="form-label">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as 'low' | 'medium' | 'high' })}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Memory Mode + Permission Mode row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Memory Mode</label>
              <select
                value={form.memoryMode}
                onChange={(e) => setForm({ ...form, memoryMode: e.target.value as 'none' | 'obsidian' | 'graphiti' | 'obsidian-graphiti' })}
                className="form-select"
              >
                <option value="none">None</option>
                <option value="obsidian">Obsidian Only</option>
                <option value="graphiti">Graphiti Only</option>
                <option value="obsidian-graphiti">Obsidian + Graphiti</option>
              </select>
            </div>
            <div>
              <label className="form-label">Permission Mode</label>
              <select
                value={form.permissionMode}
                onChange={(e) => setForm({ ...form, permissionMode: e.target.value as 'read-only' | 'ask-before-write' | 'sandbox-auto-write' })}
                className="form-select"
              >
                <option value="read-only">Read Only</option>
                <option value="ask-before-write">Ask Before Write</option>
                <option value="sandbox-auto-write">Auto Write in Sandbox</option>
              </select>
            </div>
          </div>

          {/* Workspace Path */}
          <div>
            <label className="form-label">Workspace Path</label>
            <input
              type="text"
              value={form.workspacePath}
              onChange={(e) => setForm({ ...form, workspacePath: e.target.value })}
              placeholder="D:\\project\\path"
              className="form-input font-mono text-xs"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
