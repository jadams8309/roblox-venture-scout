"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Library,
  Search,
  Pin,
  Heart,
  Archive,
  Trash2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  BarChart3,
  Sparkles,
  Filter,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAuditStore } from "@/store/useAuditStore";
import { AuditReport } from "@/types/audit";
import { formatDate, truncate, getVerdictBg, getVerdictColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

type FilterType = "all" | "pinned" | "favorited" | "archived" | "BUILD" | "REWORK" | "BURN";

const VERDICT_ICONS = {
  BUILD: CheckCircle,
  REWORK: AlertTriangle,
  BURN: XCircle,
};

function AuditCard({ report }: { report: AuditReport }) {
  const { pinReport, favoriteReport, archiveReport, deleteReport } = useAuditStore();
  const VerdictIcon = VERDICT_ICONS[report.verdict.decision];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      className={cn(
        "rounded-xl border bg-card p-5 space-y-3 group hover:border-border/80 transition-all",
        report.archived ? "opacity-60" : "",
        getVerdictBg(report.verdict.decision).split(" ")[0]
      )}
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <VerdictIcon className={cn("w-4 h-4 shrink-0", getVerdictColor(report.verdict.decision))} />
          <span className={cn("text-xs font-bold uppercase tracking-wider", getVerdictColor(report.verdict.decision))}>
            {report.verdict.decision}
          </span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">{report.verdict.confidence}% confident</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => pinReport(report.id)} className={cn("p-1.5 rounded-lg hover:bg-secondary transition-colors", report.pinned ? "text-yellow-400" : "text-muted-foreground")}>
            <Pin className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => favoriteReport(report.id)} className={cn("p-1.5 rounded-lg hover:bg-secondary transition-colors", report.favorited ? "text-red-400" : "text-muted-foreground")}>
            <Heart className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => archiveReport(report.id)} className={cn("p-1.5 rounded-lg hover:bg-secondary transition-colors", report.archived ? "text-blue-400" : "text-muted-foreground")}>
            <Archive className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => deleteReport(report.id)} className="p-1.5 rounded-lg hover:bg-secondary hover:text-red-400 text-muted-foreground transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Game Idea */}
      <p className="text-sm text-foreground font-medium leading-snug">
        {truncate(report.gameIdea, 120)}
      </p>

      {/* Stats Row */}
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Originality: <span className="text-foreground font-medium ml-1">{report.originalityScore.score}/100</span>
        </div>
        <div className="flex items-center gap-1">
          <BarChart3 className="w-3 h-3" />
          Saturation: <span className="text-foreground font-medium ml-1">{report.marketSaturation.level}</span>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <Clock className="w-3 h-3" />
          {formatDate(report.createdAt)}
        </div>
      </div>

      {/* Tags */}
      {report.tags && report.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {report.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-secondary border border-border text-[10px] text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Pinned / Favorited indicators */}
      {(report.pinned || report.favorited || report.archived) && (
        <div className="flex gap-2">
          {report.pinned && <span className="text-[10px] text-yellow-400 font-medium">📌 Pinned</span>}
          {report.favorited && <span className="text-[10px] text-red-400 font-medium">❤️ Favorited</span>}
          {report.archived && <span className="text-[10px] text-blue-400 font-medium">📦 Archived</span>}
        </div>
      )}
    </motion.div>
  );
}

export default function LibraryPage() {
  const reports = useAuditStore((s) => s.reports);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = useMemo(() => {
    let result = [...reports];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((r) =>
        r.gameIdea.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (filter) {
      case "pinned": result = result.filter((r) => r.pinned); break;
      case "favorited": result = result.filter((r) => r.favorited); break;
      case "archived": result = result.filter((r) => r.archived); break;
      case "BUILD":
      case "REWORK":
      case "BURN":
        result = result.filter((r) => r.verdict.decision === filter);
        break;
    }

    return result.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [reports, search, filter]);

  const FILTERS: { label: string; value: FilterType; count: number }[] = [
    { label: "All", value: "all", count: reports.length },
    { label: "Pinned", value: "pinned", count: reports.filter((r) => r.pinned).length },
    { label: "Favorites", value: "favorited", count: reports.filter((r) => r.favorited).length },
    { label: "Archived", value: "archived", count: reports.filter((r) => r.archived).length },
    { label: "BUILD", value: "BUILD", count: reports.filter((r) => r.verdict?.decision === "BUILD").length },
    { label: "REWORK", value: "REWORK", count: reports.filter((r) => r.verdict?.decision === "REWORK").length },
    { label: "BURN", value: "BURN", count: reports.filter((r) => r.verdict?.decision === "BURN").length },
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30">
                <Library className="w-4 h-4 text-blue-400" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Idea Library</h1>
              <span className="px-2 py-0.5 rounded-full bg-secondary border border-border text-xs text-muted-foreground">
                {reports.length} audits
              </span>
            </div>
            <p className="text-sm text-muted-foreground">All your saved venture audits in one place.</p>
          </motion.div>

          {/* Search + Filters */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your ideas..."
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-all",
                    filter === f.value
                      ? "bg-blue-500/15 border border-blue-500/30 text-blue-400"
                      : "bg-secondary border border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  {f.label}
                  {f.count > 0 && <span className="ml-1 opacity-60">({f.count})</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {reports.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center">
                <Library className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground">No audits yet</h3>
                <p className="text-sm text-muted-foreground">Run your first venture audit to save it here.</p>
              </div>
              <Link
                href="/"
                className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium hover:bg-blue-500/20 transition-colors"
              >
                Start Auditing →
              </Link>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No results match your search or filter.
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AnimatePresence>
                {filtered.map((report) => (
                  <AuditCard key={report.id} report={report} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
