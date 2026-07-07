"use client";

import { Monetization } from "@/types/audit";
import { getMonetizationColor } from "@/lib/utils";
import { DollarSign, ShoppingBag, Star, Palette, ArrowLeftRight, Sparkles } from "lucide-react";

interface MonetizationSectionProps {
  data: Monetization;
}

function MonetizationCategory({ icon, label, items, color }: { icon: React.ReactNode; label: string; items: string[]; color: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color }}>
        {icon}
        {label}
      </div>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: color, opacity: 0.6 }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MonetizationSection({ data }: MonetizationSectionProps) {
  const strengthColor = {
    Weak: "#ef4444",
    Moderate: "#f59e0b",
    Strong: "#22c55e",
  }[data.strength];

  return (
    <div className="space-y-6">
      {/* Strength Badge */}
      <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-secondary/30">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Monetization Strength</div>
          <div className="text-xl font-black" style={{ color: strengthColor }}>
            {data.strength.toUpperCase()}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground mb-1">Estimated Revenue</div>
          <div className="text-sm font-semibold text-foreground">{data.estimatedRevenue}</div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MonetizationCategory icon={<DollarSign className="w-3.5 h-3.5" />} label="Gamepasses" items={data.gamepasses} color="#22c55e" />
        <MonetizationCategory icon={<ShoppingBag className="w-3.5 h-3.5" />} label="Developer Products" items={data.developerProducts} color="#3b82f6" />
        <MonetizationCategory icon={<Star className="w-3.5 h-3.5" />} label="Subscriptions" items={data.subscriptions} color="#a78bfa" />
        <MonetizationCategory icon={<Palette className="w-3.5 h-3.5" />} label="Cosmetics" items={data.cosmetics} color="#f472b6" />
      </div>

      {/* Trading & UGC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.trading && (
          <div className="p-3 rounded-lg bg-secondary/30 border border-border space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-400 uppercase tracking-wide">
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Trading
            </div>
            <p className="text-xs text-muted-foreground">{data.trading}</p>
          </div>
        )}
        {data.ugc && (
          <div className="p-3 rounded-lg bg-secondary/30 border border-border space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              UGC Potential
            </div>
            <p className="text-xs text-muted-foreground">{data.ugc}</p>
          </div>
        )}
      </div>
    </div>
  );
}
