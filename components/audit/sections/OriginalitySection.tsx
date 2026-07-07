"use client";

import { motion } from "framer-motion";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { OriginalityScore } from "@/types/audit";
import { getScoreBg, getScoreColor } from "@/lib/utils";

interface OriginalitySectionProps {
  data: OriginalityScore;
}

export function OriginalitySection({ data }: OriginalitySectionProps) {
  const chartData = [{ value: data.score, fill: getScoreBg(data.score) }];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Gauge Chart */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="w-40 h-40 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="90%"
                barSize={14}
                data={chartData}
                startAngle={225}
                endAngle={-45}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background={{ fill: "rgba(255,255,255,0.05)" }}
                  dataKey="value"
                  cornerRadius={8}
                  angleAxisId={0}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className={`text-3xl font-black ${getScoreColor(data.score)}`}
              >
                {data.score}
              </motion.span>
              <span className="text-xs text-muted-foreground">/100</span>
            </div>
          </div>
          <p className={`text-sm font-semibold ${getScoreColor(data.score)}`}>
            {data.score >= 70 ? "Highly Original" : data.score >= 40 ? "Somewhat Unique" : "Low Originality"}
          </p>
        </div>

        {/* Explanation */}
        <div className="flex-1 space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">{data.explanation}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wide">Similar Games</h4>
              <ul className="space-y-1.5">
                {data.similarGames.map((game, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 shrink-0" />
                    {game}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-green-400 uppercase tracking-wide">What&apos;s Unique</h4>
              <ul className="space-y-1.5">
                {data.uniqueAspects.map((aspect, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400/60 shrink-0" />
                    {aspect}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {data.trendCopies.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-yellow-400 uppercase tracking-wide">Trend Copies</h4>
              <div className="flex flex-wrap gap-2">
                {data.trendCopies.map((trend, i) => (
                  <span key={i} className="px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs">
                    {trend}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
