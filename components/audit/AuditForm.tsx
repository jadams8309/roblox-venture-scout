"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuditStore } from "@/store/useAuditStore";
import { AuditReport } from "@/types/audit";
import { LOADING_STEPS } from "@/prompts/analysis";

const EXAMPLE_IDEAS = [
  "A battle royale game where players shrink over time and must fight in a shrinking arena, collecting power-ups that change their size",
  "A Roblox game where you manage a prison and your prisoners can escape. Mix between Theme Hospital and Prison Architect",
  "A competitive cooking game where players race to prepare meals for demanding NPC customers with different dietary requirements",
];

interface AuditFormProps {
  onReportGenerated: (report: AuditReport) => void;
}

export function AuditForm({ onReportGenerated }: AuditFormProps) {
  const [idea, setIdea] = useState("");
  const { setStatus, setError, setLoadingStep, saveReport } = useAuditStore();
  const status = useAuditStore((s) => s.status);
  const error = useAuditStore((s) => s.error);
  const loadingStep = useAuditStore((s) => s.loadingStep);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!idea.trim() || idea.trim().length < 10) return;

    setStatus("loading");
    setError(null);

    let stepIndex = 0;
    const stepInterval = setInterval(() => {
      if (stepIndex < LOADING_STEPS.length - 1) {
        stepIndex++;
        setLoadingStep(LOADING_STEPS[stepIndex]);
      }
    }, 1800);

    setLoadingStep(LOADING_STEPS[0]);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gameIdea: idea }),
      });

      clearInterval(stepInterval);

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setLoadingStep("Audit complete!");
      setStatus("success");
      saveReport(data.report);
      onReportGenerated(data.report);
    } catch (err) {
      clearInterval(stepInterval);
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const isLoading = status === "loading";

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your Roblox game idea... Be specific about the core mechanic, target audience, and what makes it unique."
            className="min-h-[140px] text-sm bg-card border-border focus-visible:ring-blue-500/50 resize-none pr-4 leading-relaxed"
            disabled={isLoading}
          />
          <div className="absolute bottom-3 right-3 text-[11px] text-muted-foreground">
            {idea.length} chars
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Try an example:
          </span>
          {EXAMPLE_IDEAS.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdea(ex)}
              disabled={isLoading}
              className="text-xs text-blue-400/70 hover:text-blue-400 underline-offset-2 hover:underline transition-colors disabled:opacity-40"
            >
              Example {i + 1}
            </button>
          ))}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        <Button
          type="submit"
          variant="brand"
          size="xl"
          disabled={isLoading || idea.trim().length < 10}
          className="w-full relative overflow-hidden"
        >
          {isLoading ? (
            <span className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="w-5 h-5" />
              </motion.div>
              <span className="truncate max-w-xs">{loadingStep}</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              RUN VENTURE AUDIT
            </span>
          )}
          {isLoading && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          )}
        </Button>
      </form>
    </div>
  );
}
