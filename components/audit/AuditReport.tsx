"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Gauge,
  BarChart3,
  Zap,
  Clock,
  DollarSign,
  Brain,
  RefreshCw,
  Flame,
  Lightbulb,
  Calendar,
  BookOpen,
  Code,
  Palette,
  GitBranch,
  CheckSquare,
  Search,
  Rocket,
} from "lucide-react";
import { AuditReport as AuditReportType } from "@/types/audit";
import { VerdictCard } from "./VerdictCard";
import { SectionWrapper } from "./SectionWrapper";
import { ExecutiveSummary } from "./sections/ExecutiveSummary";
import { OriginalitySection } from "./sections/OriginalitySection";
import { MarketSaturationSection } from "./sections/MarketSaturationSection";
import { ViralVelocitySection } from "./sections/ViralVelocitySection";
import { RetentionSection } from "./sections/RetentionSection";
import { MonetizationSection } from "./sections/MonetizationSection";
import { PlayerPsychologySection } from "./sections/PlayerPsychologySection";
import { CoreLoopSection } from "./sections/CoreLoopSection";
import { RoastSection } from "./sections/RoastSection";
import { PivotSection } from "./sections/PivotSection";
import { MvpSection } from "./sections/MvpSection";
import { GDDSection } from "./sections/GDDSection";
import { ArchitectureSection } from "./sections/ArchitectureSection";
import { MonetizationPlannerSection } from "./sections/MonetizationPlannerSection";
import { AssetGeneratorSection } from "./sections/AssetGeneratorSection";
import { LuaSection } from "./sections/LuaSection";
import { TasksSection } from "./sections/TasksSection";
import { OriginalityScannerSection } from "./sections/OriginalityScannerSection";
import { formatDate } from "@/lib/utils";

interface AuditReportProps {
  report: AuditReportType;
}

export function AuditReport({ report }: AuditReportProps) {
  return (
    <div className="space-y-6">
      {/* Report Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 px-1"
      >
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-foreground">Venture Audit Report</h2>
          <p className="text-sm text-muted-foreground line-clamp-1 max-w-lg">
            &ldquo;{report.gameIdea}&rdquo;
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-muted-foreground">{formatDate(report.createdAt)}</p>
          <p className="text-xs text-muted-foreground/60 font-mono">#{report.id.slice(-8)}</p>
        </div>
      </motion.div>

      {/* Verdict */}
      <VerdictCard verdict={report.verdict} />

      {/* All Sections */}
      <div className="space-y-3">
        <SectionWrapper
          title="Executive Summary"
          icon={<FileText className="w-4 h-4" />}
          accentColor="rgba(99,102,241,0.8)"
        >
          <ExecutiveSummary summary={report.executiveSummary} />
        </SectionWrapper>

        <SectionWrapper
          title="Originality Score"
          icon={<Gauge className="w-4 h-4" />}
          accentColor="rgba(59,130,246,0.8)"
        >
          <OriginalitySection data={report.originalityScore} />
        </SectionWrapper>

        <SectionWrapper
          title="Market Saturation"
          icon={<BarChart3 className="w-4 h-4" />}
          accentColor="rgba(245,158,11,0.8)"
        >
          <MarketSaturationSection data={report.marketSaturation} />
        </SectionWrapper>

        <SectionWrapper
          title="Viral Velocity"
          icon={<Zap className="w-4 h-4" />}
          accentColor="rgba(167,139,250,0.8)"
        >
          <ViralVelocitySection data={report.viralVelocity} />
        </SectionWrapper>

        <SectionWrapper
          title="Retention Analysis"
          icon={<Clock className="w-4 h-4" />}
          accentColor="rgba(34,197,94,0.8)"
        >
          <RetentionSection data={report.retentionAnalysis} />
        </SectionWrapper>

        <SectionWrapper
          title="Monetization"
          icon={<DollarSign className="w-4 h-4" />}
          accentColor="rgba(34,197,94,0.8)"
        >
          <MonetizationSection data={report.monetization} />
        </SectionWrapper>

        <SectionWrapper
          title="Player Psychology"
          icon={<Brain className="w-4 h-4" />}
          accentColor="rgba(236,72,153,0.8)"
        >
          <PlayerPsychologySection data={report.playerPsychology} />
        </SectionWrapper>

        <SectionWrapper
          title="Core Gameplay Loop"
          icon={<RefreshCw className="w-4 h-4" />}
          accentColor="rgba(59,130,246,0.8)"
        >
          <CoreLoopSection data={report.coreGameplayLoop} />
        </SectionWrapper>

        <SectionWrapper
          title="The Roast"
          icon={<Flame className="w-4 h-4" />}
          accentColor="rgba(239,68,68,0.8)"
          defaultOpen={false}
        >
          <RoastSection data={report.roast} />
        </SectionWrapper>

        <SectionWrapper
          title="The Pivot"
          icon={<Lightbulb className="w-4 h-4" />}
          accentColor="rgba(245,158,11,0.8)"
        >
          <PivotSection data={report.pivot} />
        </SectionWrapper>

        <SectionWrapper
          title="72-Hour MVP Plan"
          icon={<Calendar className="w-4 h-4" />}
          accentColor="rgba(59,130,246,0.8)"
        >
          <MvpSection data={report.mvpPlan} />
        </SectionWrapper>

        <SectionWrapper
          title="Game Design Document"
          icon={<BookOpen className="w-4 h-4" />}
          accentColor="rgba(99,102,241,0.8)"
          defaultOpen={false}
        >
          <GDDSection data={report.gameDesignDocument} />
        </SectionWrapper>

        <SectionWrapper
          title="Developer Architecture"
          icon={<Code className="w-4 h-4" />}
          accentColor="rgba(34,197,94,0.8)"
          defaultOpen={false}
        >
          <ArchitectureSection data={report.developerArchitecture} />
        </SectionWrapper>

        <SectionWrapper
          title="Monetization Planner"
          icon={<DollarSign className="w-4 h-4" />}
          accentColor="rgba(34,197,94,0.8)"
          defaultOpen={false}
        >
          <MonetizationPlannerSection data={report.monetizationPlanner} />
        </SectionWrapper>

        <SectionWrapper
          title="AI Asset Generator"
          icon={<Palette className="w-4 h-4" />}
          accentColor="rgba(167,139,250,0.8)"
          defaultOpen={false}
        >
          <AssetGeneratorSection data={report.assetGenerator} />
        </SectionWrapper>

        <SectionWrapper
          title="Lua Architecture"
          icon={<GitBranch className="w-4 h-4" />}
          accentColor="rgba(59,130,246,0.8)"
          defaultOpen={false}
        >
          <LuaSection data={report.luaPlanning} />
        </SectionWrapper>

        <SectionWrapper
          title="Task Generator"
          icon={<CheckSquare className="w-4 h-4" />}
          accentColor="rgba(245,158,11,0.8)"
          defaultOpen={false}
        >
          <TasksSection data={report.taskGenerator} />
        </SectionWrapper>

        <SectionWrapper
          title="Originality Scanner"
          icon={<Search className="w-4 h-4" />}
          accentColor="rgba(99,102,241,0.8)"
          defaultOpen={false}
        >
          <OriginalityScannerSection data={report.originalityScanner} />
        </SectionWrapper>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-2 py-4 text-xs text-muted-foreground/50"
      >
        <Rocket className="w-3 h-3" />
        <span>Generated by Roblox Venture Scout · {formatDate(report.createdAt)}</span>
      </motion.div>
    </div>
  );
}
