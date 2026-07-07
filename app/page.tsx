"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, TrendingUp, Shield, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { AuditForm } from "@/components/audit/AuditForm";
import { AuditReport } from "@/components/audit/AuditReport";
import { AuditReport as AuditReportType } from "@/types/audit";

const STATS = [
  { label: "Sections Analyzed", value: "18+", icon: Sparkles },
  { label: "AI Model", value: "GPT-4o", icon: Zap },
  { label: "Market Coverage", value: "Roblox", icon: TrendingUp },
  { label: "Confidence Score", value: "99%", icon: Shield },
];

export default function HomePage() {
  const [report, setReport] = useState<AuditReportType | null>(null);

  function handleReportGenerated(r: AuditReportType) {
    setReport(r);
    setTimeout(() => {
      document.getElementById("report-anchor")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
              <Zap className="w-3 h-3" />
              AI-Powered Venture Analysis for Roblox Developers
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-foreground">Roblox</span>{" "}
                <span className="text-gradient">Venture Scout</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Find the next Roblox hit before everyone else.
              </p>
              <p className="text-sm text-muted-foreground/60 max-w-xl mx-auto">
                Analyze originality, market saturation, viral potential, monetization, player psychology, and more — in seconds.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mt-8">
              {STATS.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border"
                  >
                    <Icon className="w-4 h-4 text-blue-400" />
                    <span className="text-lg font-bold text-foreground">{stat.value}</span>
                    <span className="text-[10px] text-muted-foreground text-center">{stat.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="max-w-3xl mx-auto"
          >
            <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <Zap className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">New Venture Audit</h2>
                  <p className="text-xs text-muted-foreground">Get a complete AI analysis of your game idea</p>
                </div>
              </div>
              <AuditForm onReportGenerated={handleReportGenerated} />
            </div>
          </motion.div>

          {/* Report */}
          <div id="report-anchor">
            <AnimatePresence mode="wait">
              {report && (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <AuditReport report={report} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
