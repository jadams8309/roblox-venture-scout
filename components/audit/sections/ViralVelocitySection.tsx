"use client";

import { motion } from "framer-motion";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { ViralVelocity } from "@/types/audit";
import { Video, Image, Youtube, TrendingUp } from "lucide-react";

interface ViralVelocitySectionProps {
  data: ViralVelocity;
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-bold" style={{ color }}>{value}/100</span>
      </div>
      <div className="h-1.5 rounded-full bg-border overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

export function ViralVelocitySection({ data }: ViralVelocitySectionProps) {
  const radarData = [
    { metric: "TikTok", value: data.tiktokPotential },
    { metric: "YouTube", value: data.youtubePotential },
    { metric: "Word of Mouth", value: data.wordOfMouth },
    { metric: "Social Flex", value: data.socialFlexFactor },
  ];

  return (
    <div className="space-y-6">
      {/* Overall Score + Radar */}
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div className="w-36 h-36">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 9 }} />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#a78bfa"
                  fill="#a78bfa"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-purple-400">{data.overallScore}</div>
            <div className="text-xs text-muted-foreground">Overall Score</div>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          <ScoreBar label="TikTok Potential" value={data.tiktokPotential} color="#f472b6" />
          <ScoreBar label="YouTube Potential" value={data.youtubePotential} color="#f87171" />
          <ScoreBar label="Word of Mouth" value={data.wordOfMouth} color="#34d399" />
          <ScoreBar label="Social Flex Factor" value={data.socialFlexFactor} color="#a78bfa" />
        </div>
      </div>

      {/* Content Ideas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-400 uppercase tracking-wide">
            <Video className="w-3.5 h-3.5" />
            TikTok Ideas
          </div>
          <ul className="space-y-1.5">
            {data.tiktokIdeas.map((idea, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-pink-400/60 shrink-0 font-mono">{i + 1}.</span>
                {idea}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-wide">
            <Image className="w-3.5 h-3.5" />
            Thumbnail Concepts
          </div>
          <ul className="space-y-1.5">
            {data.thumbnailIdeas.map((idea, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-blue-400/60 shrink-0 font-mono">{i + 1}.</span>
                {idea}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 uppercase tracking-wide">
            <Youtube className="w-3.5 h-3.5" />
            YouTube Titles
          </div>
          <ul className="space-y-1.5">
            {data.youtubeTitles.map((title, i) => (
              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-red-400/60 shrink-0 font-mono">{i + 1}.</span>
                {title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
