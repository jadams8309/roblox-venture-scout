"use client";

import { motion } from "framer-motion";
import { CoreGameplayLoop } from "@/types/audit";
import { ArrowDown } from "lucide-react";

interface CoreLoopSectionProps {
  data: CoreGameplayLoop;
}

const STEP_COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#22c55e",
  "#06b6d4",
  "#f97316",
  "#a3e635",
];

export function CoreLoopSection({ data }: CoreLoopSectionProps) {
  const steps = data.steps || [];

  return (
    <div className="flex flex-col items-center gap-0 max-w-md mx-auto">
      {steps.map((step, i) => {
        const color = STEP_COLORS[i % STEP_COLORS.length];
        const isLast = i === steps.length - 1;

        return (
          <div key={i} className="flex flex-col items-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className="w-full rounded-xl border p-4 text-center relative"
              style={{
                borderColor: `${color}30`,
                background: `${color}08`,
              }}
            >
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color }}>
                {step.name}
              </div>
              <div className="text-xs text-muted-foreground leading-relaxed">
                {step.description}
              </div>
            </motion.div>

            {!isLast && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 + 0.1 }}
                className="flex flex-col items-center py-1"
              >
                <div className="w-px h-3" style={{ background: `${color}40` }} />
                <ArrowDown className="w-3 h-3 text-muted-foreground/40" />
              </motion.div>
            )}

            {isLast && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: steps.length * 0.08 + 0.2 }}
                className="mt-2 px-4 py-1.5 rounded-full border border-border text-xs text-muted-foreground bg-secondary/50"
              >
                ↺ Loop repeats
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
