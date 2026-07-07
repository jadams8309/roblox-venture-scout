"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, XCircle, TrendingUp } from "lucide-react";
import { Verdict } from "@/types/audit";
import { getVerdictColor, getVerdictBg } from "@/lib/utils";

interface VerdictCardProps {
  verdict: Verdict;
}

const VERDICT_CONFIG = {
  BUILD: {
    icon: CheckCircle,
    label: "BUILD IT",
    description: "This idea has strong potential",
    gradient: "from-green-500/20 via-green-500/5 to-transparent",
    border: "border-green-500/30",
    glow: "shadow-green-500/10",
    textColor: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  REWORK: {
    icon: AlertTriangle,
    label: "NEEDS REWORK",
    description: "The core needs refinement",
    gradient: "from-yellow-500/20 via-yellow-500/5 to-transparent",
    border: "border-yellow-500/30",
    glow: "shadow-yellow-500/10",
    textColor: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  BURN: {
    icon: XCircle,
    label: "DON'T BUILD",
    description: "This idea won't succeed",
    gradient: "from-red-500/20 via-red-500/5 to-transparent",
    border: "border-red-500/30",
    glow: "shadow-red-500/10",
    textColor: "text-red-400",
    bgColor: "bg-red-500/10",
  },
};

export function VerdictCard({ verdict }: VerdictCardProps) {
  const config = VERDICT_CONFIG[verdict.decision];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-2xl border ${config.border} bg-card shadow-2xl ${config.glow}`}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${config.gradient} pointer-events-none`}
      />

      <div className="relative p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Verdict badge */}
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className={`flex items-center justify-center w-16 h-16 rounded-2xl ${config.bgColor} border ${config.border}`}
            >
              <Icon className={`w-8 h-8 ${config.textColor}`} />
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className={`text-3xl font-black tracking-tight ${config.textColor}`}
              >
                {config.label}
              </motion.div>
              <div className="text-sm text-muted-foreground mt-0.5">
                {config.description}
              </div>
            </div>
          </div>

          {/* Confidence */}
          <div className="sm:ml-auto flex flex-col items-start sm:items-end gap-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <span>AI Confidence</span>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-baseline gap-1"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-4xl font-black ${config.textColor}`}
              >
                <AnimatedNumber value={verdict.confidence} />
              </motion.span>
              <span className={`text-xl font-bold ${config.textColor}`}>%</span>
            </motion.div>
            <div className="w-32 h-1.5 rounded-full bg-border overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${verdict.confidence}%` }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${config.bgColor.replace("/10", "")} ${config.textColor.replace("text-", "bg-")}`}
              />
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div className="mt-5 pt-5 border-t border-border/50">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {verdict.reasoning}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const duration = 1000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}
