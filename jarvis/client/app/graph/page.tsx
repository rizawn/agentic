'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {
  Network, Search, Filter, X } from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchGraphData } from '@/lib/api';
import { mockGraphData } from '@/lib/mockData';
import type { GraphData, GraphNodeType } from '@/lib/types';

const NODE_COLORS: Record<GraphNodeType, string> = {
  project: '#00F0FF',
  agent: '#00D4AA',
  tool: '#1E90FF',
  concept: '#7DD3FC',
  file: '#4A6380',
  note: '#4A6380',
  task: '#FFB800',
};

const NODE_SIZES: Record<GraphNodeType, number> = {
  project: 20,
  agent: 16,
  tool: 14,
  concept: 12,
  file: 10,
  note: 10,
  task: 14,
};

function GraphNodeComponent({ data }: NodeProps) {
  const nodeType = (data.nodeType as GraphNodeType) || 'concept';
  const color = NODE_COLORS[nodeType];
  const size = NODE_SIZES[nodeType] || 12;
  const isHighlighted = data.highlighted as boolean;

  return (
    <div className="relative group">
      <Handle type="target" position={Position.Top} className="!bg-transparent !border-0 !w-0 !h-0" />
      <div
        className={`rounded-full cursor-pointer transition-all duration-300 ${
          isHighlighted ? 'scale-150' : 'group-hover:scale-125'
        }`}
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          boxShadow: isHighlighted
            ? `0 0 20px ${color}80, 0 0 40px ${color}40`
            : `0 0 10px ${color}50, 0 0 20px ${color}30`,
          opacity: data.dimmed ? 0.2 : 1,
        }}
      />
      <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-[family-name:var(--font-heading)] transition-opacity pointer-events-none ${
        isHighlighted
          ? 'text-jarvis-text-primary opacity-100 font-semibold'
          : 'text-jarvis-text-muted opacity-70 group-hover:opacity-100'
      }`}>
        {data.label as string}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-transparent !border-0 !w-0 !h-0" />
    </div>
  );
}

const nodeTypes = { graphNode: GraphNodeComponent };

// Deterministic fallback position for nodes without a fixed layout slot —
// stable across re-renders (Math.random here made nodes jump on every render)
function hashPosition(id: string): { x: number; y: number } {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  hash = Math.abs(hash);
  return { x: (hash % 800) + 100, y: ((hash >> 4) % 600) + 60 };
}

const GRAPH_POSITIONS: Record<string, { x: number; y: number }> = {
  'machine-learning': { x: 500, y: 40 },
  'claude-code': { x: 700, y: 200 },
  'obsidian-vault': { x: 160, y: 260 },
  'memory-module': { x: 400, y: 240 },
  'ai-orchestrator': { x: 560, y: 360 },
  'codex': { x: 800, y: 400 },
  'graphiti': { x: 300, y: 460 },
  'vector-search': { x: 200, y: 580 },
  'dashboard-ui': { x: 560, y: 560 },
  'api-integration': { x: 360, y: 700 },
  'task-management': { x: 760, y: 620 },
  'frontend': { x: 440, y: 680 },
  'backend': { x: 680, y: 700 },
  'token-metrics': { x: 900, y: 560 },
};

const LEGEND_ITEMS = [
  { label: 'Project', type: 'project' as GraphNodeType, color: '#00F0FF' },
  { label: 'Agent', type: 'agent' as GraphNodeType, color: '#00D4AA' },
  { label: 'Tool', type: 'tool' as GraphNodeType, color: '#1E90FF' },
  { label: 'Concept', type: 'concept' as GraphNodeType, color: '#7DD3FC' },
  { label: 'File/Note', type: 'file' as GraphNodeType, color: '#4A6380' },
  { label: 'Task', type: 'task' as GraphNodeType, color: '#FFB800' },
];

export default function GraphPage() {
  const [graphData, setGraphData] = useState<GraphData>(mockGraphData);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<Set<GraphNodeType>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchGraphData();
        if (data) setGraphData(data);
      } catch {}
    };
    load();
  }, []);

  const searchMatch = searchQuery.toLowerCase();

  const initialNodes: Node[] = useMemo(() => graphData.nodes.map((node) => {
    const isFiltered = activeFilters.size > 0 && !activeFilters.has(node.type);
    const isSearchMatch = searchQuery && node.label.toLowerCase().includes(searchMatch);
    const isDimmed = (searchQuery && !isSearchMatch) || isFiltered;

    return {
      id: node.id,
      type: 'graphNode',
      position: GRAPH_POSITIONS[node.id] || hashPosition(node.id),
      data: {
        label: node.label,
        nodeType: node.type,
        highlighted: isSearchMatch || selectedNode === node.id,
        dimmed: isDimmed,
      },
    };
  }), [graphData.nodes, searchQuery, searchMatch, activeFilters, selectedNode]);

  const initialEdges: Edge[] = useMemo(() => graphData.edges.map((edge, i) => ({
    id: `e-${edge.source}-${edge.target}-${i}`,
    source: edge.source,
    target: edge.target,
    style: { stroke: 'rgba(0, 240, 255, 0.12)', strokeWidth: 1.5 },
    animated: false,
  })), [graphData.edges]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when search/filter changes
  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const toggleFilter = (type: GraphNodeType) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  };

  const nodeCount = graphData.nodes.length;
  const edgeCount = graphData.edges.length;

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col relative" style={{ paddingBottom: 'var(--statusbar-height)' }}>
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-jarvis-border bg-jarvis-panel-solid/60 backdrop-blur-sm shrink-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-jarvis-teal/15 border border-jarvis-teal/30 flex items-center justify-center">
              <Network size={14} className="text-jarvis-teal" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Knowledge Graph</h1>
              <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                {nodeCount} Nodes • {edgeCount} Edges
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search nodes..."
                className="w-48 pl-8 pr-8 py-1.5 rounded border border-jarvis-border bg-jarvis-bg/50 text-xs text-jarvis-text-primary placeholder:text-jarvis-text-muted focus:border-jarvis-cyan/40 focus:outline-none transition-colors font-[family-name:var(--font-heading)]"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-jarvis-text-muted hover:text-jarvis-cyan">
                  <X size={11} />
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-[family-name:var(--font-heading)] transition-all ${
                showFilters || activeFilters.size > 0
                  ? 'border-jarvis-cyan/40 text-jarvis-cyan bg-jarvis-cyan/[0.05]'
                  : 'border-jarvis-border text-jarvis-text-secondary hover:bg-white/4'
              }`}
            >
              <Filter size={12} />
              Filter
              {activeFilters.size > 0 && (
                <span className="text-[9px] font-bold px-1 rounded bg-jarvis-cyan/20 text-jarvis-cyan">{activeFilters.size}</span>
              )}
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        {showFilters && (
          <div className="flex items-center gap-2 px-4 py-2 border-b border-jarvis-border bg-jarvis-panel-solid/40 backdrop-blur-sm shrink-0 z-10 animate-fade-in">
            <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider mr-2">Show:</span>
            {LEGEND_ITEMS.map((item) => (
              <button
                key={item.type}
                onClick={() => toggleFilter(item.type)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-[family-name:var(--font-heading)] transition-all border ${
                  activeFilters.size === 0 || activeFilters.has(item.type)
                    ? 'border-jarvis-border text-jarvis-text-primary bg-jarvis-bg/30'
                    : 'border-transparent text-jarvis-text-muted opacity-40'
                }`}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </button>
            ))}
            {activeFilters.size > 0 && (
              <button
                onClick={() => setActiveFilters(new Set())}
                className="text-[10px] text-jarvis-red font-[family-name:var(--font-heading)] hover:text-jarvis-red/80 ml-2"
              >
                Clear
              </button>
            )}
          </div>
        )}

        {/* Graph Area */}
        <div className="flex-1 relative" style={{ minHeight: 0 }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            minZoom={0.2}
            maxZoom={3}
            proOptions={{ hideAttribution: true }}
            style={{ background: 'transparent' }}
            onNodeClick={(_event, node) => setSelectedNode(node.id === selectedNode ? null : node.id)}
            onPaneClick={() => setSelectedNode(null)}
          >
            <Background color="rgba(0,240,255,0.015)" gap={30} />
            <Controls
              showInteractive={false}
              className="!bg-jarvis-panel-solid !border-jarvis-border !rounded-lg !shadow-none"
              style={{ bottom: 20, left: 20 }}
            />
            <MiniMap
              nodeColor={(node) => NODE_COLORS[(node.data?.nodeType as GraphNodeType) || 'concept'] || '#4A6380'}
              maskColor="rgba(6, 11, 24, 0.8)"
              style={{
                background: 'rgba(10, 22, 40, 0.95)',
                border: '1px solid rgba(0, 240, 255, 0.12)',
                borderRadius: 8,
              }}
              pannable
              zoomable
            />
          </ReactFlow>

          {/* Legend (bottom-left) */}
          <div className="absolute bottom-4 left-16 flex items-center gap-4 px-3 py-2 rounded-lg bg-jarvis-panel-solid/90 border border-jarvis-border backdrop-blur-sm z-10">
            {LEGEND_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Selected Node Info (bottom-right) */}
          {selectedNode && (
            <div className="absolute bottom-4 right-4 w-64 p-3 rounded-lg bg-jarvis-panel-solid/95 border border-jarvis-cyan/30 backdrop-blur-sm z-10 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Node Info</span>
                <button onClick={() => setSelectedNode(null)} className="text-jarvis-text-muted hover:text-jarvis-cyan">
                  <X size={12} />
                </button>
              </div>
              {(() => {
                const node = graphData.nodes.find((n) => n.id === selectedNode);
                if (!node) return null;
                const connectedEdges = graphData.edges.filter((e) => e.source === selectedNode || e.target === selectedNode);
                return (
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: NODE_COLORS[node.type] }} />
                      <p className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{node.label}</p>
                    </div>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Type: {node.type}</p>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Connections: {connectedEdges.length}</p>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </JarvisShell>
  );
}
