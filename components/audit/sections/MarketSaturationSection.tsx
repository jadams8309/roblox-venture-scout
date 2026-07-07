"use client";

import { MarketSaturation } from "@/types/audit";
import { getSaturationBadge } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface MarketSaturationSectionProps {
  data: MarketSaturation;
}

const SATURATION_CONFIG = {
  Low: { bar: "w-1/3 bg-green-500", label: "Low Competition — Great opportunity to enter", color: "text-green-400" },
  Medium: { bar: "w-2/3 bg-yellow-500", label: "Moderate Competition — Differentiation needed", color: "text-yellow-400" },
  High: { bar: "w-full bg-red-500", label: "High Competition — Very difficult to break in", color: "text-red-400" },
};

export function MarketSaturationSection({ data }: MarketSaturationSectionProps) {
  const config = SATURATION_CONFIG[data.level];

  return (
    <div className="space-y-6">
      {/* Saturation Level */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">Market Saturation Level</span>
          <span className={cn("px-3 py-1 rounded-full border text-xs font-bold", getSaturationBadge(data.level))}>
            {data.level.toUpperCase()}
          </span>
        </div>
        <div className="h-2 rounded-full bg-border overflow-hidden">
          <div className={cn("h-full rounded-full transition-all duration-700", config.bar)} />
        </div>
        <p className={cn("text-xs", config.color)}>{config.label}</p>
      </div>

      {/* Similar Games Table */}
      {data.similarGames.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-foreground uppercase tracking-wide">Similar Games in Market</h4>
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="grid grid-cols-4 gap-0 text-[10px] font-semibold text-muted-foreground uppercase tracking-wide bg-secondary/50 px-4 py-2.5">
              <span>Game</span>
              <span>Genre</span>
              <span className="col-span-1 hidden sm:block">Core Loop</span>
              <span>Competition</span>
            </div>
            <div className="divide-y divide-border">
              {data.similarGames.map((game, i) => (
                <div key={i} className="grid grid-cols-4 gap-0 px-4 py-3 text-xs hover:bg-secondary/30 transition-colors">
                  <span className="font-medium text-foreground truncate pr-2">{game.name}</span>
                  <span className="text-muted-foreground truncate pr-2">{game.genre}</span>
                  <span className="text-muted-foreground truncate pr-2 hidden sm:block">{game.coreLoop}</span>
                  <span className={cn("font-medium", getSaturationBadge(game.competition).split(" ")[1])}>
                    {game.competition}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
