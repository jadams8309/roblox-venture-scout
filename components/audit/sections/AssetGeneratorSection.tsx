"use client";

import { useState } from "react";
import { AssetGenerator } from "@/types/audit";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface AssetGeneratorSectionProps {
  data: AssetGenerator;
}

const TOOLS = [
  { key: "leonardoPrompts", label: "Leonardo AI", color: "#f59e0b", dot: "bg-yellow-400" },
  { key: "midjourneyPrompts", label: "Midjourney", color: "#a78bfa", dot: "bg-purple-400" },
  { key: "fireflyPrompts", label: "Adobe Firefly", color: "#f472b6", dot: "bg-pink-400" },
] as const;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded hover:bg-white/10 transition-colors"
      title="Copy prompt"
    >
      {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3 text-muted-foreground hover:text-foreground" />}
    </button>
  );
}

export function AssetGeneratorSection({ data }: AssetGeneratorSectionProps) {
  return (
    <div className="space-y-5">
      <p className="text-xs text-muted-foreground">
        Copy these prompts directly into AI image generators to create assets for your game.
      </p>
      {TOOLS.map((tool) => {
        const prompts = data[tool.key];
        if (!prompts || prompts.length === 0) return null;
        return (
          <div key={tool.key} className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={{ color: tool.color }}>
              <span className={cn("w-2 h-2 rounded-full", tool.dot)} />
              {tool.label}
            </div>
            <div className="space-y-2">
              {prompts.map((prompt, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between gap-2 p-3 rounded-lg bg-[#0a0a0a] border border-border group"
                >
                  <p className="text-xs text-muted-foreground leading-relaxed font-mono flex-1">{prompt}</p>
                  <CopyButton text={prompt} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
