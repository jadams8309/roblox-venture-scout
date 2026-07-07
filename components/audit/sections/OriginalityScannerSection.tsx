"use client";

import { motion } from "framer-motion";
import { OriginalityScanner } from "@/types/audit";
import { AlertTriangle, Search, Target, TrendingUp } from "lucide-react";
import { getScoreColor, getScoreBg } from "@/lib/utils";

interface OriginalityScannerSectionProps {
  data: OriginalityScanner;
}

export function OriginalityScannerSection({ data }: OriginalityScannerSectionProps) {
  return (
    <div className="space-y-5">
      <div className="p-3 rounded-lg bg-secondary/30 border border-border text-xs text-muted-foreground italic">
        ⚠️ This scanner simulates Roblox search results. Real API integration coming in a future update.
      </div>

      {/* Confidence Score */}
      <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-secondary/20">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
            className="text-3xl font-black"
            style={{ color: getScoreBg(data.confidenceScore) }}
          >
            {data.confidenceScore}%
          </motion.div>
          <div className="text-xs text-muted-foreground">Confidence Score</div>
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-wide">
            <Target className="w-3.5 h-3.5" />
            Potential Niche
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{data.potentialNiche}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Similar Games */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-400 uppercase tracking-wide">
            <Search className="w-3.5 h-3.5" />
            Similar Games Found
          </div>
          <ul className="space-y-1.5">
            {data.similarGames.map((game, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground p-2 rounded-lg bg-secondary/30 border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60 shrink-0" />
                {game}
              </li>
            ))}
          </ul>
        </div>

        {/* Risks */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 uppercase tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5" />
            Risks
          </div>
          <ul className="space-y-1.5">
            {data.risks.map((risk, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground p-2 rounded-lg bg-secondary/30 border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 shrink-0 mt-0.5" />
                {risk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
