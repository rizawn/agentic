'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare, Send, Bot, Search,
  Plus, Code2, Cog, } from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { mockLogs } from '@/lib/mockData';
import type { LogEntry } from '@/lib/types';

interface Conversation {
  id: string;
  title: string;
  agentId: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

const MOCK_CONVERSATIONS: Conversation[] = [
  { id: 'conv-1', title: 'Auth Module Implementation', agentId: 'claude-code', lastMessage: 'I\'ve finished implementing the JWT middleware. All tests pass.', timestamp: '14:32', unread: 2 },
  { id: 'conv-2', title: 'API Endpoint Design', agentId: 'codex', lastMessage: 'Here\'s my analysis of the REST endpoint structure...', timestamp: '13:15', unread: 0 },
  { id: 'conv-3', title: 'Database Schema Review', agentId: 'claude-code', lastMessage: 'The migration is ready. Should I apply it?', timestamp: '12:48', unread: 1 },
  { id: 'conv-4', title: 'Performance Optimization', agentId: 'claude-code', lastMessage: 'Found 3 N+1 query issues in the dashboard endpoints.', timestamp: '11:20', unread: 0 },
  { id: 'conv-5', title: 'Test Suite Expansion', agentId: 'codex', lastMessage: 'Coverage is now at 84%. Here are the remaining gaps...', timestamp: 'Yesterday', unread: 0 },
];

const AGENT_INFO: Record<string, { name: string; color: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = {
  'claude-code': { name: 'Claude Code', color: '#D4A574', icon: Code2 },
  'codex': { name: 'Codex', color: '#10A37F', icon: Cog },
};

export default function ConversationsPage() {
  const [conversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [selectedConv, setSelectedConv] = useState<string>('conv-1');
  const [messages, setMessages] = useState<LogEntry[]>(mockLogs.slice(0, 20));
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    connectWebSocket();
    const remove = addWSListener((event) => {
      if (event.type === 'log') {
        const newLog: LogEntry = {
          id: `ws_msg_${Date.now()}`,
          taskId: event.taskId,
          agentId: event.agentId,
          level: event.level,
          message: event.message,
          timestamp: event.timestamp,
        };
        setMessages((prev) => [...prev, newLog]);
      }
    });
    return () => { remove(); disconnectWebSocket(); };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const userMsg: LogEntry = {
      id: `user_${Date.now()}`,
      taskId: '',
      agentId: 'user',
      level: 'command',
      message: inputText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
  };

  const selectedConvData = conversations.find((c) => c.id === selectedConv);
  const agentInfo = selectedConvData ? AGENT_INFO[selectedConvData.agentId] : null;

  const filteredConversations = searchQuery
    ? conversations.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : conversations;

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-teal/15 border border-jarvis-teal/30 flex items-center justify-center">
              <MessageSquare size={16} className="text-jarvis-teal" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Conversations</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                Agent communication history
              </p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2 text-xs py-2 px-4">
            <Plus size={14} />
            New Chat
          </button>
        </div>

        {/* Main Layout */}
        <div className="flex-1 min-h-0 grid grid-cols-[300px_1fr] gap-4">
          {/* Left: Conversation List */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="px-3 py-2 border-b border-jarvis-border">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-8 pr-3 py-1.5 rounded border border-jarvis-border bg-jarvis-bg/50 text-xs text-jarvis-text-primary placeholder:text-jarvis-text-muted focus:border-jarvis-cyan/40 focus:outline-none transition-colors font-[family-name:var(--font-heading)]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conv) => {
                const agent = AGENT_INFO[conv.agentId];
                const isSelected = selectedConv === conv.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConv(conv.id)}
                    className={`w-full text-left px-4 py-3 border-b border-jarvis-border-subtle transition-all ${
                      isSelected ? 'bg-jarvis-cyan/[0.06] border-l-2 border-l-jarvis-cyan' : 'hover:bg-jarvis-cyan/[0.02]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{conv.title}</p>
                        <p className="text-[10px] text-jarvis-text-muted mt-0.5 truncate">{conv.lastMessage}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[9px] font-medium font-[family-name:var(--font-heading)]" style={{ color: agent?.color }}>
                            {agent?.name}
                          </span>
                          <span className="text-jarvis-text-muted text-[9px]">•</span>
                          <span className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-mono)]">{conv.timestamp}</span>
                        </div>
                      </div>
                      {conv.unread > 0 && (
                        <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-jarvis-cyan/20 text-jarvis-cyan border border-jarvis-cyan/30 shrink-0">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Chat Area */}
          <div className="hud-panel flex flex-col min-h-0">
            {/* Chat Header */}
            {selectedConvData && (
              <div className="flex items-center justify-between px-4 py-3 border-b border-jarvis-border">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${agentInfo?.color}15`, border: `1px solid ${agentInfo?.color}30` }}
                  >
                    <span style={{ color: agentInfo?.color }}>
                      {agentInfo && React.createElement(agentInfo.icon, { size: 14 })}
                    </span>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedConvData.title}</p>
                    <p className="text-[9px] font-[family-name:var(--font-heading)]" style={{ color: agentInfo?.color }}>{agentInfo?.name}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => {
                const isUser = msg.agentId === 'user';
                const isSystem = msg.level === 'system' || msg.level === 'info';
                return (
                  <div key={msg.id || idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] ${
                      isUser
                        ? 'bg-jarvis-cyan/10 border border-jarvis-cyan/20 rounded-2xl rounded-br-sm'
                        : isSystem
                        ? 'bg-jarvis-bg/50 border border-jarvis-border-subtle rounded-lg'
                        : 'bg-jarvis-panel-solid border border-jarvis-border rounded-2xl rounded-bl-sm'
                    } px-4 py-2.5`}>
                      {!isUser && (
                        <div className="flex items-center gap-1.5 mb-1">
                          <Bot size={10} className="text-jarvis-cyan" />
                          <span className="text-[9px] font-semibold text-jarvis-cyan font-[family-name:var(--font-heading)]">{msg.agentId || 'System'}</span>
                          <span className="text-[8px] text-jarvis-text-muted font-[family-name:var(--font-mono)]">{msg.timestamp}</span>
                        </div>
                      )}
                      <p className={`text-[12px] leading-relaxed ${isUser ? 'text-jarvis-cyan' : 'text-jarvis-text-primary'}`}>
                        {msg.message}
                      </p>
                      {isUser && (
                        <p className="text-[8px] text-jarvis-text-muted text-right mt-1 font-[family-name:var(--font-mono)]">{msg.timestamp}</p>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-jarvis-border">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Send a message to the agent..."
                  className="flex-1 form-input text-xs py-2.5"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  className="btn-primary p-2.5 disabled:opacity-30"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
