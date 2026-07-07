"use client";

import { DeveloperArchitecture } from "@/types/audit";
import { Folder, Server, Database, Cpu, Wifi, Box } from "lucide-react";

interface ArchitectureSectionProps {
  data: DeveloperArchitecture;
}

function ArchBlock({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  if (!value) return null;
  return (
    <div className="p-3 rounded-lg border border-border bg-secondary/20 space-y-1.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color }}>
        {icon}
        {label}
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{value}</p>
    </div>
  );
}

export function ArchitectureSection({ data }: ArchitectureSectionProps) {
  return (
    <div className="space-y-5">
      {/* Framework recommendation */}
      <div className="p-4 rounded-xl border border-blue-500/25 bg-blue-500/5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wide">Recommended Framework</span>
          <span className="px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold">
            {data.framework}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{data.frameworkReason}</p>
      </div>

      {/* Folder Structure */}
      {data.folderStructure && data.folderStructure.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-400 uppercase tracking-wide">
            <Folder className="w-3.5 h-3.5" />
            Folder Structure
          </div>
          <div className="rounded-lg bg-[#0a0a0a] border border-border p-4 font-mono">
            {data.folderStructure.map((line, i) => (
              <div key={i} className="text-xs text-muted-foreground leading-relaxed">
                {line}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services */}
      {data.services && data.services.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-green-400 uppercase tracking-wide">
            <Cpu className="w-3.5 h-3.5" />
            Services
          </div>
          <ul className="space-y-1">
            {data.services.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="shrink-0 w-1 h-1 rounded-full bg-green-400/50 mt-1.5" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Architecture blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ArchBlock icon={<Server className="w-3.5 h-3.5" />} label="ServerScriptService" value={data.serverScriptService} color="#3b82f6" />
        <ArchBlock icon={<Box className="w-3.5 h-3.5" />} label="ReplicatedStorage" value={data.replicatedStorage} color="#a78bfa" />
        <ArchBlock icon={<Cpu className="w-3.5 h-3.5" />} label="StarterPlayer" value={data.starterPlayer} color="#f472b6" />
        <ArchBlock icon={<Folder className="w-3.5 h-3.5" />} label="Modules" value={data.modules} color="#f59e0b" />
        <ArchBlock icon={<Wifi className="w-3.5 h-3.5" />} label="RemoteEvents" value={data.remoteEvents} color="#22c55e" />
        <ArchBlock icon={<Database className="w-3.5 h-3.5" />} label="DataStores" value={data.dataStores} color="#06b6d4" />
      </div>
    </div>
  );
}
