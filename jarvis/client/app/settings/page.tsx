'use client';

import React, { useState } from 'react';
import {
  Settings, Server, Bot, Shield,
  Brain, Palette, Info, Save, RotateCcw,
  CheckCircle, AlertTriangle, Bell,
  Wifi } from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';

interface SettingsSection {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const SECTIONS: SettingsSection[] = [
  { id: 'server', label: 'Server Connection', icon: Server },
  { id: 'agents', label: 'Agent Configuration', icon: Bot },
  { id: 'memory', label: 'Memory Sources', icon: Brain },
  { id: 'permissions', label: 'Permissions', icon: Shield },
  { id: 'display', label: 'Display & Theme', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'system', label: 'System Info', icon: Info },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('server');
  const [hasChanges, setHasChanges] = useState(false);
  const [saved, setSaved] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    // Server
    apiUrl: 'http://localhost:4000',
    wsUrl: 'ws://localhost:4000/ws/logs',
    autoReconnect: true,
    reconnectInterval: 3,

    // Agents
    defaultAgent: 'claude-code',
    defaultPriority: 'medium',
    defaultMemoryMode: 'obsidian-graphiti',
    defaultPermission: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',

    // Memory
    obsidianPath: 'D:\\Obsidian\\life2',
    graphitiEndpoint: 'http://localhost:8000',
    vectorEndpoint: 'http://localhost:6333',
    autoIndex: true,
    indexInterval: 30,

    // Permissions
    highRiskApproval: true,
    mediumRiskApproval: false,
    lowRiskAutoApprove: true,

    // Display
    theme: 'dark-hud',
    fontSize: 13,
    showScanlines: true,
    showAnimations: true,
    terminalFont: 'JetBrains Mono',

    // Notifications
    taskComplete: true,
    taskFailed: true,
    approvalRequired: true,
    soundEnabled: false,
  });

  const updateSetting = <K extends keyof typeof settings>(key: K, value: (typeof settings)[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
    setSaved(false);
  };

  const handleSave = () => {
    // In MVP, settings are ephemeral — just show saved feedback
    setHasChanges(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setSettings({
      apiUrl: 'http://localhost:4000',
      wsUrl: 'ws://localhost:4000/ws/logs',
      autoReconnect: true,
      reconnectInterval: 3,
      defaultAgent: 'claude-code',
      defaultPriority: 'medium',
      defaultMemoryMode: 'obsidian-graphiti',
      defaultPermission: 'ask-before-write',
      workspacePath: 'D:\\AI-Orchestrator',
      obsidianPath: 'D:\\Obsidian\\life2',
      graphitiEndpoint: 'http://localhost:8000',
      vectorEndpoint: 'http://localhost:6333',
      autoIndex: true,
      indexInterval: 30,
      highRiskApproval: true,
      mediumRiskApproval: false,
      lowRiskAutoApprove: true,
      theme: 'dark-hud',
      fontSize: 13,
      showScanlines: true,
      showAnimations: true,
      terminalFont: 'JetBrains Mono',
      taskComplete: true,
      taskFailed: true,
      approvalRequired: true,
      soundEnabled: false,
    });
    setHasChanges(false);
  };

  const renderToggle = (value: boolean, onChange: (v: boolean) => void) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-9 h-5 rounded-full transition-all ${
        value ? 'bg-jarvis-cyan/30 border-jarvis-cyan/50' : 'bg-jarvis-bg border-jarvis-border'
      } border`}
    >
      <div
        className={`absolute top-0.5 w-3.5 h-3.5 rounded-full transition-all ${
          value ? 'left-[18px] bg-jarvis-cyan shadow-[0_0_8px_rgba(0,240,255,0.5)]' : 'left-0.5 bg-jarvis-text-muted'
        }`}
      />
    </button>
  );

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Page Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-amber/15 border border-jarvis-amber/30 flex items-center justify-center">
              <Settings size={16} className="text-jarvis-amber" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Settings</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                Configure JARVIS Agent Control Room
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saved && (
              <div className="flex items-center gap-1.5 text-jarvis-green text-xs font-[family-name:var(--font-heading)] animate-fade-in">
                <CheckCircle size={14} />
                Saved
              </div>
            )}
            <button onClick={handleReset} className="btn-secondary flex items-center gap-2 text-xs py-2 px-4">
              <RotateCcw size={12} />
              Reset
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanges}
              className="btn-primary flex items-center gap-2 text-xs py-2 px-4 disabled:opacity-40"
            >
              <Save size={12} />
              Save Changes
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-[220px_1fr] gap-4">
          {/* Left: Section Nav */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="hud-panel-header">
              <h3>Categories</h3>
            </div>
            <nav className="flex-1 overflow-y-auto py-1">
              {SECTIONS.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`sidebar-item w-full text-left ${isActive ? 'sidebar-item-active' : ''}`}
                  >
                    <Icon size={14} className={isActive ? 'text-jarvis-cyan' : ''} />
                    <span className="flex-1 text-[11.5px]">{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Settings Content */}
          <div className="hud-panel flex flex-col min-h-0 overflow-y-auto" style={{ paddingBottom: 'var(--statusbar-height)' }}>
            <div className="p-5 space-y-6">
              {/* SERVER */}
              {activeSection === 'server' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Server size={18} className="text-jarvis-cyan" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Server Connection</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Configure backend API and WebSocket connection</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">API Base URL</label>
                      <input type="text" value={settings.apiUrl} onChange={(e) => updateSetting('apiUrl', e.target.value)} className="form-input font-mono text-xs" />
                    </div>
                    <div>
                      <label className="form-label">WebSocket URL</label>
                      <input type="text" value={settings.wsUrl} onChange={(e) => updateSetting('wsUrl', e.target.value)} className="form-input font-mono text-xs" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Auto Reconnect</p>
                      <p className="text-[10px] text-jarvis-text-muted">Automatically reconnect on connection loss</p>
                    </div>
                    {renderToggle(settings.autoReconnect, (v) => updateSetting('autoReconnect', v))}
                  </div>

                  <div>
                    <label className="form-label">Reconnect Interval (seconds)</label>
                    <input type="number" value={settings.reconnectInterval} onChange={(e) => updateSetting('reconnectInterval', parseInt(e.target.value) || 3)} className="form-input text-xs w-32" min={1} max={30} />
                  </div>

                  {/* Connection Status */}
                  <div className="p-3 rounded border border-jarvis-green/20 bg-jarvis-green/[0.03]">
                    <div className="flex items-center gap-2">
                      <Wifi size={14} className="text-jarvis-green" />
                      <span className="text-xs font-medium text-jarvis-green font-[family-name:var(--font-heading)]">Connected</span>
                    </div>
                    <p className="text-[10px] text-jarvis-text-muted mt-1 font-[family-name:var(--font-mono)]">Server: {settings.apiUrl}</p>
                  </div>
                </div>
              )}

              {/* AGENTS */}
              {activeSection === 'agents' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Bot size={18} className="text-jarvis-purple" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Agent Configuration</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Default settings for agent task execution</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Default Agent</label>
                      <select value={settings.defaultAgent} onChange={(e) => updateSetting('defaultAgent', e.target.value)} className="form-select text-xs">
                        <option value="claude-code">Claude Code</option>
                        <option value="codex">Codex</option>
                        <option value="auto">Auto</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Default Priority</label>
                      <select value={settings.defaultPriority} onChange={(e) => updateSetting('defaultPriority', e.target.value)} className="form-select text-xs">
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Default Memory Mode</label>
                      <select value={settings.defaultMemoryMode} onChange={(e) => updateSetting('defaultMemoryMode', e.target.value)} className="form-select text-xs">
                        <option value="none">None</option>
                        <option value="obsidian">Obsidian Only</option>
                        <option value="graphiti">Graphiti Only</option>
                        <option value="obsidian-graphiti">Obsidian + Graphiti</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Default Permission Mode</label>
                      <select value={settings.defaultPermission} onChange={(e) => updateSetting('defaultPermission', e.target.value)} className="form-select text-xs">
                        <option value="read-only">Read Only</option>
                        <option value="ask-before-write">Ask Before Write</option>
                        <option value="sandbox-auto-write">Auto Write in Sandbox</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Default Workspace Path</label>
                    <input type="text" value={settings.workspacePath} onChange={(e) => updateSetting('workspacePath', e.target.value)} className="form-input font-mono text-xs" />
                  </div>
                </div>
              )}

              {/* MEMORY */}
              {activeSection === 'memory' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain size={18} className="text-jarvis-teal" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Memory Sources</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Configure Obsidian, Graphiti, and Vector Search</p>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Obsidian Vault Path</label>
                    <input type="text" value={settings.obsidianPath} onChange={(e) => updateSetting('obsidianPath', e.target.value)} className="form-input font-mono text-xs" />
                  </div>

                  <div>
                    <label className="form-label">Graphiti Endpoint</label>
                    <input type="text" value={settings.graphitiEndpoint} onChange={(e) => updateSetting('graphitiEndpoint', e.target.value)} className="form-input font-mono text-xs" />
                  </div>

                  <div>
                    <label className="form-label">Vector Search Endpoint</label>
                    <input type="text" value={settings.vectorEndpoint} onChange={(e) => updateSetting('vectorEndpoint', e.target.value)} className="form-input font-mono text-xs" />
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Auto Re-index</p>
                      <p className="text-[10px] text-jarvis-text-muted">Automatically re-index sources on changes</p>
                    </div>
                    {renderToggle(settings.autoIndex, (v) => updateSetting('autoIndex', v))}
                  </div>

                  <div>
                    <label className="form-label">Re-index Interval (minutes)</label>
                    <input type="number" value={settings.indexInterval} onChange={(e) => updateSetting('indexInterval', parseInt(e.target.value) || 30)} className="form-input text-xs w-32" min={5} max={120} />
                  </div>
                </div>
              )}

              {/* PERMISSIONS */}
              {activeSection === 'permissions' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield size={18} className="text-jarvis-green" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Permissions & Safety</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Control agent action approval requirements</p>
                    </div>
                  </div>

                  <div className="p-3 rounded border border-jarvis-amber/20 bg-jarvis-amber/[0.03]">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle size={12} className="text-jarvis-amber" />
                      <span className="text-[10px] font-semibold text-jarvis-amber font-[family-name:var(--font-heading)] uppercase tracking-wider">Safety Notice</span>
                    </div>
                    <p className="text-[11px] text-jarvis-text-muted">High-risk actions (.env changes, file deletion, git push) should always require approval.</p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-jarvis-red" />
                        <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">High Risk — Require Approval</p>
                      </div>
                      <p className="text-[10px] text-jarvis-text-muted ml-4">.env, deletions, git push, package install</p>
                    </div>
                    {renderToggle(settings.highRiskApproval, (v) => updateSetting('highRiskApproval', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-jarvis-amber" />
                        <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Medium Risk — Require Approval</p>
                      </div>
                      <p className="text-[10px] text-jarvis-text-muted ml-4">Config changes, schema migrations</p>
                    </div>
                    {renderToggle(settings.mediumRiskApproval, (v) => updateSetting('mediumRiskApproval', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-jarvis-green" />
                        <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Low Risk — Auto Approve</p>
                      </div>
                      <p className="text-[10px] text-jarvis-text-muted ml-4">Read operations, code formatting</p>
                    </div>
                    {renderToggle(settings.lowRiskAutoApprove, (v) => updateSetting('lowRiskAutoApprove', v))}
                  </div>
                </div>
              )}

              {/* DISPLAY */}
              {activeSection === 'display' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Palette size={18} className="text-jarvis-blue" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Display & Theme</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Customize appearance and visual effects</p>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Theme</label>
                    <select value={settings.theme} onChange={(e) => updateSetting('theme', e.target.value)} className="form-select text-xs">
                      <option value="dark-hud">Dark HUD (Default)</option>
                      <option value="dark-minimal">Dark Minimal</option>
                      <option value="dark-neon">Dark Neon</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Terminal Font Size</label>
                    <input type="number" value={settings.fontSize} onChange={(e) => updateSetting('fontSize', parseInt(e.target.value) || 13)} className="form-input text-xs w-32" min={10} max={18} />
                  </div>

                  <div>
                    <label className="form-label">Terminal Font Family</label>
                    <select value={settings.terminalFont} onChange={(e) => updateSetting('terminalFont', e.target.value)} className="form-select text-xs">
                      <option value="JetBrains Mono">JetBrains Mono</option>
                      <option value="Fira Code">Fira Code</option>
                      <option value="Source Code Pro">Source Code Pro</option>
                      <option value="Cascadia Code">Cascadia Code</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between py-3 border-t border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Scan Line Effect</p>
                      <p className="text-[10px] text-jarvis-text-muted">CRT-style scan lines on terminal</p>
                    </div>
                    {renderToggle(settings.showScanlines, (v) => updateSetting('showScanlines', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Animations</p>
                      <p className="text-[10px] text-jarvis-text-muted">Glow effects, pulse animations, transitions</p>
                    </div>
                    {renderToggle(settings.showAnimations, (v) => updateSetting('showAnimations', v))}
                  </div>
                </div>
              )}

              {/* NOTIFICATIONS */}
              {activeSection === 'notifications' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Bell size={18} className="text-jarvis-amber" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Notifications</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Configure alert and notification preferences</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Task Completed</p>
                      <p className="text-[10px] text-jarvis-text-muted">Notify when a task finishes successfully</p>
                    </div>
                    {renderToggle(settings.taskComplete, (v) => updateSetting('taskComplete', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Task Failed</p>
                      <p className="text-[10px] text-jarvis-text-muted">Notify when a task encounters an error</p>
                    </div>
                    {renderToggle(settings.taskFailed, (v) => updateSetting('taskFailed', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Approval Required</p>
                      <p className="text-[10px] text-jarvis-text-muted">Notify when agent needs approval for an action</p>
                    </div>
                    {renderToggle(settings.approvalRequired, (v) => updateSetting('approvalRequired', v))}
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-jarvis-border-subtle">
                    <div>
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Sound Effects</p>
                      <p className="text-[10px] text-jarvis-text-muted">Play sounds for notifications</p>
                    </div>
                    {renderToggle(settings.soundEnabled, (v) => updateSetting('soundEnabled', v))}
                  </div>
                </div>
              )}

              {/* SYSTEM INFO */}
              {activeSection === 'system' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Info size={18} className="text-jarvis-text-secondary" />
                    <div>
                      <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">System Information</h2>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Version info and diagnostics</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">App Name</span>
                      <span className="text-[11px] text-jarvis-text-primary font-bold font-[family-name:var(--font-heading)]">JARVIS — Agent Control Room</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Version</span>
                      <span className="text-[11px] text-jarvis-cyan font-[family-name:var(--font-mono)]">v1.0.0-beta</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Frontend</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">Next.js 15 + React 19</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Backend</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">Express.js + WebSocket</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Data Store</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">In-Memory (MVP)</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Styling</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">Tailwind CSS v4</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                      <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Charts</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">Recharts + ReactFlow</span>
                    </div>
                  </div>

                  <div className="p-3 rounded border border-jarvis-border-subtle bg-jarvis-bg/30 mt-4">
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider uppercase mb-2">Build Info</p>
                    <code className="text-[10px] text-jarvis-text-secondary font-[family-name:var(--font-mono)] block leading-relaxed">
                      Build: MVP 1.0.0-beta{'\n'}
                      Mode: Development{'\n'}
                      Data: In-memory (resets on restart){'\n'}
                      Integration: Mock (real agent CLI pending)
                    </code>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
