"use client";

import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { RetentionAnalysis } from "@/types/audit";
import { AlertTriangle, TrendingDown } from "lucide-react";

interface RetentionSectionProps {
  data: RetentionAnalysis;
}

export function RetentionSection({ data }: RetentionSectionProps) {
  const chartData = [
    { day: "Day 0", retention: 100 },
    { day: "Day 1", retention: data.day1 },
    { day: "Day 7", retention: data.day7 },
    { day: "Day 30", retention: data.day30 },
  ];

  const avgRetention = Math.round((data.day1 + data.day7 + data.day30) / 3);

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Day 1 Retention", value: data.day1, color: data.day1 >= 40 ? "text-green-400" : data.day1 >= 20 ? "text-yellow-400" : "text-red-400" },
          { label: "Day 7 Retention", value: data.day7, color: data.day7 >= 20 ? "text-green-400" : data.day7 >= 10 ? "text-yellow-400" : "text-red-400" },
          { label: "Day 30 Retention", value: data.day30, color: data.day30 >= 10 ? "text-green-400" : data.day30 >= 5 ? "text-yellow-400" : "text-red-400" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-secondary/30 p-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-2xl font-black ${stat.color}`}
            >
              {stat.value}%
            </motion.div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Retention Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }}
              labelStyle={{ color: "rgba(255,255,255,0.6)" }}
              itemStyle={{ color: "#34d399" }}
              formatter={(v: number) => [`${v}%`, "Retention"]}
            />
            <ReferenceLine y={avgRetention} stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" label={{ value: "Avg", fill: "rgba(255,255,255,0.3)", fontSize: 10 }} />
            <Line type="monotone" dataKey="retention" stroke="#34d399" strokeWidth={2} dot={{ fill: "#34d399", r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Weak Points & Quitter Moments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-400 uppercase tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5" />
            Weak Points
          </div>
          <ul className="space-y-1.5">
            {data.weakPoints.map((point, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-yellow-400/50 shrink-0">•</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 uppercase tracking-wide">
            <TrendingDown className="w-3.5 h-3.5" />
            Where Players Quit
          </div>
          <ul className="space-y-1.5">
            {data.quitterMoments.map((moment, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-red-400/50 shrink-0">•</span>
                {moment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
