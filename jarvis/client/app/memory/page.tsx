'use client';

import React, { useState, useEffect } from 'react';
import {
  Brain, Search, Database, Network, FileText,
  RefreshCw, CheckCircle, XCircle, Loader2,
  BookOpen, HardDrive, Globe, Zap,
  X,
} from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchMemorySources, searchMemory } from '@/lib/api';
import { mockMemorySources } from '@/lib/mockData';
import type { MemorySource } from '@/lib/types';

const SOURCE_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'markdown-vault': BookOpen,
  'knowledge-graph': Network,
  'vector-search': Database,
  'database': HardDrive,
};

const SOURCE_COLORS: Record<string, string> = {
  'markdown-vault': '#8B5CF6',
  'knowledge-graph': '#00D4AA',
  'vector-search': '#1E90FF',
  'database': '#FFB800',
};

interface SearchResult {
  id: string;
  title: string;
  content: string;
  path: string;
  tags: string[];
  relevance: number;
}

function formatNum(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export default function MemoryPage() {
  const [sources, setSources] = useState<MemorySource[]>(mockMemorySources);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMemorySources();
        if (data) setSources(data);
      } catch {}
    };
    load();
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setHasSearched(true);
    try {
      const data = await searchMemory(searchQuery);
      if (data?.results) {
        setSearchResults(data.results.map((r) => ({
          id: r.id, title: r.title, path: r.path, relevance: r.relevance,
          content: r.excerpt, tags: r.links,
        })));
      } else {
        // Mock results for demo
        setSearchResults([
          { id: '1', title: 'Memory Retrieval Architecture', content: 'The memory retrieval module uses a multi-layer approach combining Obsidian vault scanning and Graphiti knowledge graph queries...', path: 'notes/architecture/memory-retrieval.md', tags: ['architecture', 'memory'], relevance: 0.95 },
          { id: '2', title: 'Vector Search Implementation', content: 'Implementation notes for the vector search integration using Qdrant as the vector database backend...', path: 'notes/implementation/vector-search.md', tags: ['implementation', 'vector'], relevance: 0.87 },
          { id: '3', title: 'Agent Task Management', content: 'Task management patterns for orchestrating multiple coding agents with proper queue management...', path: 'notes/patterns/task-management.md', tags: ['patterns', 'tasks'], relevance: 0.72 },
        ]);
      }
    } catch {
      // Mock fallback
      setSearchResults([
        { id: '1', title: 'Memory Retrieval Architecture', content: 'The memory retrieval module uses a multi-layer approach combining Obsidian vault scanning...', path: 'notes/architecture/memory-retrieval.md', tags: ['architecture', 'memory'], relevance: 0.95 },
        { id: '2', title: 'Vector Search Implementation', content: 'Implementation notes for the vector search integration using Qdrant...', path: 'notes/implementation/vector-search.md', tags: ['implementation', 'vector'], relevance: 0.87 },
      ]);
    }
    setIsSearching(false);
  };

  const totalMemories = sources.reduce((acc, s) => acc + (s.noteCount || s.nodeCount || 0), 0);
  const totalConnections = sources.reduce((acc, s) => acc + (s.edgeCount || 0), 0);
  const connectedSources = sources.filter((s) => s.status === 'connected').length;

  const selectedSourceData = sources.find((s) => s.id === selectedSource);

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Page Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-purple/15 border border-jarvis-purple/30 flex items-center justify-center">
              <Brain size={16} className="text-jarvis-purple" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Memory System</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                {connectedSources}/{sources.length} Sources Connected • {formatNum(totalMemories)} Memories
              </p>
            </div>
          </div>
          <button className="btn-secondary flex items-center gap-2 text-xs py-2 px-4">
            <RefreshCw size={12} />
            Re-index All
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-3 shrink-0">
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Database size={12} className="text-jarvis-cyan" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Total Sources</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{sources.length}</p>
            <p className="text-[10px] text-jarvis-green font-[family-name:var(--font-heading)]">{connectedSources} active</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <FileText size={12} className="text-jarvis-teal" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Memories</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatNum(totalMemories)}</p>
            <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Notes + Nodes</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Network size={12} className="text-jarvis-blue" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Connections</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatNum(totalConnections)}</p>
            <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Graph edges</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Zap size={12} className="text-jarvis-amber" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Health</span>
            </div>
            <p className="text-xl font-bold text-jarvis-green font-[family-name:var(--font-display)]">Good</p>
            <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">All systems</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_400px] gap-4">
          {/* Left: Source Cards + Search */}
          <div className="flex flex-col gap-4 min-h-0">
            {/* Memory Sources */}
            <div className="hud-panel flex flex-col" style={{ minHeight: '240px' }}>
              <div className="hud-panel-header">
                <h3>Memory Sources</h3>
              </div>
              <div className="flex-1 p-3 grid grid-cols-2 gap-3 content-start overflow-y-auto">
                {sources.map((source) => {
                  const Icon = SOURCE_ICONS[source.type] || Database;
                  const color = SOURCE_COLORS[source.type] || '#4A6380';
                  const isSelected = selectedSource === source.id;
                  return (
                    <button
                      key={source.id}
                      onClick={() => setSelectedSource(isSelected ? null : source.id)}
                      className={`text-left p-3 rounded-lg border transition-all ${
                        isSelected
                          ? 'border-jarvis-cyan/40 bg-jarvis-cyan/[0.06]'
                          : source.status === 'connected'
                          ? 'border-jarvis-border hover:border-jarvis-border-glow bg-jarvis-bg/30'
                          : 'border-jarvis-border-subtle bg-jarvis-bg/10 opacity-60'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                        >
                          <span style={{ color }}><Icon size={16} /></span>
                        </div>
                        <div className="flex items-center gap-1">
                          {source.status === 'connected' ? (
                            <CheckCircle size={12} className="text-jarvis-green" />
                          ) : source.status === 'indexing' ? (
                            <Loader2 size={12} className="text-jarvis-amber animate-spin" />
                          ) : (
                            <XCircle size={12} className="text-jarvis-red" />
                          )}
                          <span className={`text-[8px] font-semibold uppercase tracking-wider font-[family-name:var(--font-heading)] ${
                            source.status === 'connected' ? 'text-jarvis-green' : source.status === 'indexing' ? 'text-jarvis-amber' : 'text-jarvis-red'
                          }`}>
                            {source.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{source.name}</p>
                      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] mt-0.5">
                        {source.noteCount ? `${formatNum(source.noteCount)} notes` : ''}
                        {source.noteCount && source.nodeCount ? ' • ' : ''}
                        {source.nodeCount ? `${formatNum(source.nodeCount)} nodes` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Memory Search */}
            <div className="hud-panel flex flex-col flex-1 min-h-0">
              <div className="hud-panel-header">
                <h3>Memory Search</h3>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      placeholder="Search across all memory sources..."
                      className="form-input pl-9 text-xs"
                    />
                    {searchQuery && (
                      <button onClick={() => { setSearchQuery(''); setSearchResults([]); setHasSearched(false); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-jarvis-text-muted hover:text-jarvis-cyan">
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={handleSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className="btn-primary flex items-center gap-2 text-xs py-2.5 px-4 disabled:opacity-40"
                  >
                    {isSearching ? <Loader2 size={12} className="animate-spin" /> : <Search size={12} />}
                    Search
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto border-t border-jarvis-border-subtle">
                {isSearching ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 size={20} className="text-jarvis-cyan animate-spin" />
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <div key={result.id} className="px-4 py-3 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors cursor-pointer">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{result.title}</h4>
                          <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-mono)] mt-0.5 truncate">{result.path}</p>
                          <p className="text-[11px] text-jarvis-text-secondary mt-1 leading-relaxed line-clamp-2">{result.content}</p>
                          {result.tags.length > 0 && (
                            <div className="flex items-center gap-1 mt-1.5">
                              {result.tags.map((tag) => (
                                <span key={tag} className="text-[8px] font-semibold px-1.5 py-0.5 rounded bg-jarvis-cyan/10 text-jarvis-cyan border border-jarvis-cyan/20 font-[family-name:var(--font-heading)]">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="text-[10px] font-bold text-jarvis-green font-[family-name:var(--font-mono)] shrink-0">
                          {Math.round(result.relevance * 100)}%
                        </span>
                      </div>
                    </div>
                  ))
                ) : hasSearched ? (
                  <div className="flex items-center justify-center h-full text-jarvis-text-muted">
                    <p className="text-xs font-[family-name:var(--font-heading)]">No results found</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-jarvis-text-muted">
                    <Search size={24} className="mb-2 opacity-20" />
                    <p className="text-xs font-[family-name:var(--font-heading)]">Search across all memory sources</p>
                    <p className="text-[10px] mt-1">Notes, knowledge graph, and vector store</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Source Detail */}
          <div className="hud-panel flex flex-col min-h-0">
            {selectedSourceData ? (
              <>
                <div className="hud-panel-header">
                  <h3>Source Detail</h3>
                  <button onClick={() => setSelectedSource(null)} className="p-1.5 rounded text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan/[0.05] transition-all">
                    <X size={14} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Source Header */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${SOURCE_COLORS[selectedSourceData.type] || '#4A6380'}15`,
                        border: `1px solid ${SOURCE_COLORS[selectedSourceData.type] || '#4A6380'}30`,
                      }}
                    >
                      <span style={{ color: SOURCE_COLORS[selectedSourceData.type] || '#4A6380' }}>
                        {React.createElement(SOURCE_ICONS[selectedSourceData.type] || Database, { size: 22 })}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedSourceData.name}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`status-dot ${selectedSourceData.status === 'connected' ? 'status-dot-connected' : 'status-dot-error'}`} style={{ width: 6, height: 6 }} />
                        <span className={`text-[10px] font-semibold uppercase tracking-wider font-[family-name:var(--font-heading)] ${
                          selectedSourceData.status === 'connected' ? 'text-jarvis-green' : 'text-jarvis-red'
                        }`}>
                          {selectedSourceData.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Type */}
                  <div className="p-3 rounded border border-jarvis-border-subtle bg-jarvis-bg/30">
                    <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider mb-1">Type</p>
                    <p className="text-[12px] text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedSourceData.type}</p>
                  </div>

                  {/* Connection */}
                  {selectedSourceData.path && (
                    <div className="p-3 rounded border border-jarvis-border-subtle bg-jarvis-bg/30">
                      <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider mb-1">Path</p>
                      <code className="text-[11px] text-jarvis-cyan font-[family-name:var(--font-mono)]">{selectedSourceData.path}</code>
                    </div>
                  )}
                  {selectedSourceData.endpoint && (
                    <div className="p-3 rounded border border-jarvis-border-subtle bg-jarvis-bg/30">
                      <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider mb-1">Endpoint</p>
                      <div className="flex items-center gap-2">
                        <Globe size={12} className="text-jarvis-blue shrink-0" />
                        <code className="text-[11px] text-jarvis-blue font-[family-name:var(--font-mono)]">{selectedSourceData.endpoint}</code>
                      </div>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="space-y-2">
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Statistics</p>
                    {selectedSourceData.noteCount !== undefined && (
                      <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                        <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-heading)]">Notes</span>
                        <span className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatNum(selectedSourceData.noteCount)}</span>
                      </div>
                    )}
                    {selectedSourceData.nodeCount !== undefined && (
                      <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                        <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-heading)]">Nodes</span>
                        <span className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatNum(selectedSourceData.nodeCount)}</span>
                      </div>
                    )}
                    {selectedSourceData.edgeCount !== undefined && (
                      <div className="flex items-center justify-between py-2 border-b border-jarvis-border-subtle">
                        <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-heading)]">Edges</span>
                        <span className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatNum(selectedSourceData.edgeCount)}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-2">
                    <button className="btn-primary w-full flex items-center justify-center gap-2 text-xs py-2">
                      <RefreshCw size={12} />
                      Re-index Source
                    </button>
                    <button className="btn-secondary w-full flex items-center justify-center gap-2 text-xs py-2">
                      <Search size={12} />
                      Browse Contents
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <Brain size={32} className="text-jarvis-text-muted mx-auto mb-3 opacity-20" />
                  <p className="text-sm text-jarvis-text-muted font-[family-name:var(--font-heading)]">Select a source to view details</p>
                  <p className="text-[10px] text-jarvis-text-muted mt-1">Click any memory source card</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
