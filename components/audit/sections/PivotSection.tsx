"use client";

import { motion } from "framer-motion";
import { PivotIdea } from "@/types/audit";
import { TrendingUp, Zap, Sparkles } from "lucide-react";

interface PivotSectionProps {
  data: PivotIdea[];
}

const PIVOT_COLORS = ["#3b82f6", "#a78bfa", "#22c55e"];

export function PivotSection({ data }: PivotSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {data.map((pivot, i) => {
        const color = PIVOT_COLORS[i % PIVOT_COLORS.length];
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl border p-4 space-y-3 flex flex-col"
            style={{ borderColor: `${color}25`, background: `${color}06` }}
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color }}>
                Pivot {i + 1}
              </div>
              <h4 className="text-sm font-semibold text-foreground">{pivot.title}</h4>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{pivot.description}</p>
            </div>

            <div className="space-y-2 mt-auto pt-3 border-t" style={{ borderColor: `${color}15` }}>
              <div className="flex items-start gap-2 text-xs">
                <TrendingUp className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-400" />
                <span className="text-muted-foreground"><span className="text-green-400 font-medium">Retention:</span> {pivot.retentionImprovement}</span>
              </div>
              <div className="flex items-start gap-2 text-xs">
                <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0 text-yellow-400" />
                <span className="text-muted-foreground"><span className="text-yellow-400 font-medium">Virality:</span> {pivot.viralityImprovement}</span>
              </div>
              <div className="flex items-start gap-2 text-xs">
                <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0 text-purple-400" />
                <span className="text-muted-foreground"><span className="text-purple-400 font-medium">Originality:</span> {pivot.originalityImprovement}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
