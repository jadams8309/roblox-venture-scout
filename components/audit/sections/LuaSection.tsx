"use client";

import { LuaPlanning } from "@/types/audit";
import { GitBranch, Layers, Cpu, ArrowRight, Wifi, Database } from "lucide-react";

interface LuaSectionProps {
  data: LuaPlanning;
}

function CodeBlock({ label, icon, value, color }: { label: string; icon: React.ReactNode; value: string | string[]; color: string }) {
  const content = Array.isArray(value) ? value.join("\n") : value;
  if (!content) return null;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color }}>
        {icon}
        {label}
      </div>
      <div className="rounded-lg bg-[#0a0a0a] border border-border p-3">
        <pre className="text-xs text-muted-foreground font-mono whitespace-pre-wrap leading-relaxed">{content}</pre>
      </div>
    </div>
  );
}

export function LuaSection({ data }: LuaSectionProps) {
  return (
    <div className="space-y-5">
      <CodeBlock label="Class Diagram" icon={<GitBranch className="w-3.5 h-3.5" />} value={data.classDiagram} color="#3b82f6" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <CodeBlock label="Module Hierarchy" icon={<Layers className="w-3.5 h-3.5" />} value={data.moduleHierarchy} color="#a78bfa" />
        <CodeBlock label="Service Hierarchy" icon={<Cpu className="w-3.5 h-3.5" />} value={data.serviceHierarchy} color="#22c55e" />
      </div>
      <CodeBlock label="Data Flow" icon={<ArrowRight className="w-3.5 h-3.5" />} value={data.dataFlow} color="#f59e0b" />
      <CodeBlock label="Networking" icon={<Wifi className="w-3.5 h-3.5" />} value={data.networking} color="#f472b6" />
      <CodeBlock label="Save System" icon={<Database className="w-3.5 h-3.5" />} value={data.saveSystem} color="#06b6d4" />
    </div>
  );
}
