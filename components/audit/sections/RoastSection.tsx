"use client";

import { motion } from "framer-motion";
import { Roast } from "@/types/audit";
import { XCircle, LogOut, Frown, Copy } from "lucide-react";

interface RoastSectionProps {
  data: Roast;
}

const ROAST_SECTIONS = [
  { key: "whyItWillFail", label: "Why It Will Fail", icon: XCircle, color: "#ef4444" },
  { key: "whyPlayersWillLeave", label: "Why Players Will Leave", icon: LogOut, color: "#f97316" },
  { key: "whatWillGetBoring", label: "What Gets Boring", icon: Frown, color: "#f59e0b" },
  { key: "whatAlreadyExists", label: "Already Exists", icon: Copy, color: "#a78bfa" },
] as const;

export function RoastSection({ data }: RoastSectionProps) {
  return (
    <div className="space-y-5">
      <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20 text-xs text-red-400/80 italic">
        ⚠️ Warning: This is a brutally honest roast. It&apos;s meant to help you build a better game, not to discourage you.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ROAST_SECTIONS.map((section, si) => {
          const Icon = section.icon;
          const items = data[section.key];
          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: si * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color: section.color }}>
                <Icon className="w-3.5 h-3.5" />
                {section.label}
              </div>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={i} className="flex gap-2 text-xs text-muted-foreground p-2 rounded-lg bg-secondary/30 border border-border">
                    <span className="shrink-0 font-bold" style={{ color: section.color }}>{i + 1}.</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
