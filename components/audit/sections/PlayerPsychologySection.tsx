"use client";

import { PlayerPsychology } from "@/types/audit";
import { Zap, Trophy, Crown, Target, Package, Lock, Swords } from "lucide-react";

interface PlayerPsychologySectionProps {
  data: PlayerPsychology;
}

const PSYCHOLOGY_ITEMS = [
  { key: "firstDopamineHit", label: "First Dopamine Hit", icon: Zap, color: "#f59e0b", description: "The first moment of reward" },
  { key: "firstFlex", label: "First Flex", icon: Trophy, color: "#a78bfa", description: "When players can show off" },
  { key: "socialStatus", label: "Social Status", icon: Crown, color: "#f472b6", description: "How status is earned" },
  { key: "grinding", label: "Grinding Loop", icon: Target, color: "#3b82f6", description: "The repeat mechanic" },
  { key: "collection", label: "Collection Drive", icon: Package, color: "#34d399", description: "What players collect" },
  { key: "scarcity", label: "Scarcity", icon: Lock, color: "#ef4444", description: "Limited items / FOMO" },
  { key: "competition", label: "Competition", icon: Swords, color: "#f59e0b", description: "Competitive elements" },
] as const;

export function PlayerPsychologySection({ data }: PlayerPsychologySectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {PSYCHOLOGY_ITEMS.map((item) => {
        const Icon = item.icon;
        const value = data[item.key];
        return (
          <div
            key={item.key}
            className="flex gap-3 p-3 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors"
          >
            <div
              className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 mt-0.5"
              style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
            >
              <Icon className="w-4 h-4" style={{ color: item.color }} />
            </div>
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-semibold text-foreground">{item.label}</div>
              <div className="text-xs text-muted-foreground/60">{item.description}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
