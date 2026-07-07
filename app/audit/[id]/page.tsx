"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { AuditReport } from "@/components/audit/AuditReport";
import { useAuditStore } from "@/store/useAuditStore";

interface AuditPageProps {
  params: Promise<{ id: string }>;
}

export default function AuditPage({ params }: AuditPageProps) {
  const { id } = use(params);
  const reports = useAuditStore((s) => s.reports);
  const report = reports.find((r) => r.id === id);

  if (!report) {
    return (
      <div className="min-h-screen bg-background grid-bg">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Audit Not Found</h1>
          <p className="text-muted-foreground mb-6">This audit may have been deleted or doesn&apos;t exist.</p>
          <Link
            href="/library"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium hover:bg-blue-500/20 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link
            href="/library"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </Link>
        </motion.div>
        <AuditReport report={report} />
      </main>
    </div>
  );
}
